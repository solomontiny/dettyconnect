import { createFileRoute } from "@tanstack/react-router";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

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

async function hmacSha512(key: string, data: string): Promise<string> {
  const encoder = new TextEncoder();
  const keyData = encoder.encode(key);
  const messageData = encoder.encode(data);

  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"],
  );

  const signature = await crypto.subtle.sign("HMAC", cryptoKey, messageData);
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

async function verifyPaystackSignature(
  payload: string,
  signature: string | null,
  secret: string,
): Promise<boolean> {
  if (!signature) return false;

  const expectedSignature = await hmacSha512(secret, payload);

  return timingSafeEqual(signature, expectedSignature);
}

async function verifyTransactionWithPaystack(
  reference: string,
  secretKey: string,
): Promise<{ success: boolean; data?: PaystackWebhookPayload["data"]; error?: string }> {
  const response = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
    headers: {
      Authorization: `Bearer ${secretKey}`,
    },
  });

  const result = await response.json();

  if (!result.status) {
    return { success: false, error: result.message || "Paystack verification failed" };
  }

  return { success: true, data: result.data };
}

function PaystackWebhookComponent() {
  return null;
}

export const Route = createFileRoute("/api/webhooks/paystack")({
  component: PaystackWebhookComponent,
  server: {
    handlers: {
      POST: async ({ request }) => {
        function getEnv(key: string): string | undefined {
          if (typeof globalThis !== "undefined" && globalThis.__env__?.[key]) {
            return globalThis.__env__[key] as string;
          }
          return process.env[key];
        }

        const paystackSecret = getEnv("PAYSTACK_SECRET_KEY");

        if (!paystackSecret) {
          console.error("[Webhook] Missing PAYSTACK_SECRET_KEY");
          return new Response(JSON.stringify({ error: "Server configuration error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        const signature = request.headers.get("x-paystack-signature");
        const rawBody = await request.text();

        const isValidSignature = await verifyPaystackSignature(rawBody, signature, paystackSecret);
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

        const { reference, amount, currency, metadata } = payload.data;
        const orderId = metadata?.orderId as string;

        if (!orderId) {
          console.error("[Webhook] No orderId in metadata");
          return new Response(JSON.stringify({ error: "Missing orderId" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const verification = await verifyTransactionWithPaystack(reference, paystackSecret);
        if (!verification.success || !verification.data) {
          console.error("[Webhook] Paystack verification failed:", verification.error);
          return new Response(JSON.stringify({ error: verification.error }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const verifiedData = verification.data;

        if (verifiedData.status !== "success") {
          return new Response(JSON.stringify({ error: "Transaction not successful" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        if (verifiedData.currency !== "NGN") {
          return new Response(JSON.stringify({ error: "Invalid currency" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const paidAmount = verifiedData.amount / 100;
        if (!db) {
          console.error("[Webhook] Database not configured");
          return new Response(JSON.stringify({ error: "Database not configured" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        const orderResult = await db.execute(sql`
          SELECT * FROM orders WHERE id = ${orderId} AND transaction_reference = ${reference}
        `);

        if (!orderResult.rows[0]) {
          console.error("[Webhook] Order not found:", orderId);
          return new Response(JSON.stringify({ error: "Order not found" }), {
            status: 404,
            headers: { "Content-Type": "application/json" },
          });
        }

        const order = orderResult.rows[0] as Record<string, unknown>;

        if (paidAmount !== order["amount_ngn"]) {
          await db.execute(sql`
            UPDATE orders SET payment_status = 'failed', updated_at = NOW() WHERE id = ${orderId}
          `);
          return new Response(JSON.stringify({ error: "Amount mismatch" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        // Atomic payment processing via database RPC
        const rpcResult = await db.execute(sql`
          SELECT * FROM process_payment_atomic(${orderId}, ${reference}, 'paystack')
        `);

        if (!rpcResult.rows[0]) {
          console.error("[Webhook] RPC error: no result");
          return new Response(JSON.stringify({ error: "Payment processing failed" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        const result = rpcResult.rows[0] as {
          success: boolean;
          message: string;
          tickets_issued: number;
        };

        if (!result.success) {
          // Check if it's an "already processed" case
          if (
            result.message === "Already processed" ||
            result.message === "Payment already verified" ||
            result.message === "Payment already processed"
          ) {
            return new Response(JSON.stringify({ received: true, message: result.message }), {
              status: 200,
              headers: { "Content-Type": "application/json" },
            });
          }
          console.error("[Webhook] Payment processing failed:", result.message);
          return new Response(JSON.stringify({ error: result.message }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        console.log(
          `[Webhook] Payment verified for order ${orderId}, reference ${reference}, tickets issued: ${result.tickets_issued}`,
        );

        return new Response(
          JSON.stringify({
            received: true,
            message: "Payment processed",
            tickets_issued: result.tickets_issued,
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" },
          },
        );
      },
    },
  },
});
