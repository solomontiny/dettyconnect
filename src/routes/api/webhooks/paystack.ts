import { createServerRoute } from "@tanstack/react-start/server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { createHash, timingSafeEqual } from "node:crypto";

interface PaystackWebhookPayload {
  event: string;
  data: {
    id: number;
    reference: string;
    amount: number;
    status: string;
    gateway_response: string;
    paid_at: string;
    channel: string;
    currency: string;
    ip_address: string;
    metadata: {
      orderId: string;
      [key: string]: unknown;
    };
    customer: {
      email: string;
    };
  };
}

async function verifyPaystackSignature(
  payload: string,
  signature: string | null,
  secret: string,
): Promise<boolean> {
  if (!signature) return false;

  const hash = createHash("sha512");
  hash.update(payload);
  const expectedSignature = hash.digest("hex");

  const providedBuffer = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expectedSignature, "hex");

  if (providedBuffer.length !== expectedBuffer.length) return false;

  return timingSafeEqual(providedBuffer, expectedBuffer);
}

export const ServerRoute = createServerRoute({
  method: "POST",
  handler: async ({ request }) => {
    const paystackSecret = process.env["PAYSTACK_SECRET_KEY"];
    const webhookSecret = process.env["PAYSTACK_WEBHOOK_SECRET"];

    if (!paystackSecret || !webhookSecret) {
      console.error("[Webhook] Missing Paystack configuration");
      return new Response(JSON.stringify({ error: "Server configuration error" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const signature = request.headers.get("x-paystack-signature");
    const rawBody = await request.text();

    const isValidSignature = await verifyPaystackSignature(rawBody, signature, webhookSecret);
    if (!isValidSignature) {
      console.warn("[Webhook] Invalid signature");
      return new Response(JSON.stringify({ error: "Invalid signature" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    let payload: PaystackWebhookPayload;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (payload.event !== "charge.success") {
      return new Response(JSON.stringify({ received: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { reference, amount, metadata } = payload.data;
    const orderId = metadata?.orderId as string;

    if (!orderId) {
      console.error("[Webhook] No orderId in metadata");
      return new Response(JSON.stringify({ error: "Missing orderId" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .eq("transaction_reference", reference)
      .single();

    if (orderError || !order) {
      console.error("[Webhook] Order not found:", orderId);
      return new Response(JSON.stringify({ error: "Order not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (order.payment_status === "paid") {
      return new Response(JSON.stringify({ received: true, message: "Already processed" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const paidAmount = amount / 100;
    if (paidAmount !== order.amount_ngn) {
      await supabaseAdmin.from("orders").update({ payment_status: "failed" }).eq("id", orderId);

      return new Response(JSON.stringify({ error: "Amount mismatch" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { data: existingPayment } = await supabaseAdmin
      .from("payments")
      .select("id")
      .eq("order_id", orderId)
      .eq("provider_reference", reference)
      .single();

    if (existingPayment) {
      return new Response(JSON.stringify({ received: true, message: "Already recorded" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { error: paymentError } = await supabaseAdmin.from("payments").insert({
      order_id: orderId,
      provider: "paystack",
      provider_reference: reference,
      status: "verified",
      verified_at: new Date().toISOString(),
    });

    if (paymentError) {
      console.error("[Webhook] Failed to record payment:", paymentError);
      return new Response(JSON.stringify({ error: "Failed to record payment" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { data: orderItems } = await supabaseAdmin
      .from("order_items")
      .select("*, ticket_types(*)")
      .eq("order_id", orderId);

    if (orderItems && orderItems.length > 0) {
      for (const item of orderItems) {
        const ticketType = item.ticket_types;
        for (let i = 0; i < item.quantity; i++) {
          const ticketNumber = `DC-${orderId.slice(0, 8).toUpperCase()}-${ticketType.id.slice(0, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}-${i}`;

          await supabaseAdmin.from("tickets").insert({
            order_id: orderId,
            user_id: order.user_id,
            event_id: order.event_id,
            ticket_type_id: ticketType.id,
            ticket_number: ticketNumber,
            status: "valid",
          });
        }

        await supabaseAdmin
          .from("ticket_types")
          .update({ total_quantity: ticketType.total_quantity - item.quantity })
          .eq("id", ticketType.id);
      }
    }

    await supabaseAdmin.from("orders").update({ payment_status: "paid" }).eq("id", orderId);

    console.log(`[Webhook] Payment verified for order ${orderId}, reference ${reference}`);

    return new Response(JSON.stringify({ received: true, message: "Payment processed" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  },
});
