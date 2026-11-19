import { useLoaderData, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, CheckCircle, AlertCircle, Ticket } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

interface VerificationResult {
  success: boolean;
  orderId: string;
  message: string;
  ticketsIssued?: number;
}

export const verifyPaystackPayment = createServerFn({ method: "POST" })
  .validator((data: { orderId: string; reference: string }) => data)
  .handler(async ({ data }) => {
    const { orderId, reference } = data;

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .eq("transaction_reference", reference)
      .single();

    if (orderError || !order) {
      throw new Error("Order not found");
    }

    if (order.payment_status === "paid") {
      return { success: true, orderId, message: "Payment already verified", ticketsIssued: 0 };
    }

    const paystackSecret = process.env["PAYSTACK_SECRET_KEY"];
    if (!paystackSecret) {
      throw new Error("Payment configuration error");
    }

    const response = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: {
        Authorization: `Bearer ${paystackSecret}`,
      },
    });

    const result = await response.json();

    if (!result.status || result.data.status !== "success") {
      await supabase.from("orders").update({ payment_status: "failed" }).eq("id", orderId);

      return { success: false, orderId, message: result.message || "Payment verification failed" };
    }

    const paidAmount = result.data.amount / 100;
    if (paidAmount !== order.amount_ngn) {
      await supabase.from("orders").update({ payment_status: "failed" }).eq("id", orderId);

      return { success: false, orderId, message: "Amount mismatch" };
    }

    const { data: existingPayment } = await supabase
      .from("payments")
      .select("id")
      .eq("order_id", orderId)
      .eq("provider_reference", reference)
      .single();

    if (existingPayment) {
      return { success: true, orderId, message: "Payment already processed", ticketsIssued: 0 };
    }

    const { error: paymentError } = await supabase.from("payments").insert({
      order_id: orderId,
      provider: "paystack",
      provider_reference: reference,
      status: "verified",
      verified_at: new Date().toISOString(),
    });

    if (paymentError) {
      throw new Error("Failed to record payment");
    }

    const { data: orderItems } = await supabase
      .from("order_items")
      .select("*, ticket_types(*)")
      .eq("order_id", orderId);

    let ticketsIssued = 0;
    if (orderItems && orderItems.length > 0) {
      for (const item of orderItems) {
        const ticketType = item.ticket_types;
        for (let i = 0; i < item.quantity; i++) {
          const ticketNumber = `DC-${orderId.slice(0, 8).toUpperCase()}-${ticketType.id.slice(0, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}-${i}`;

          const { error: ticketError } = await supabase.from("tickets").insert({
            order_id: orderId,
            user_id: order.user_id,
            event_id: order.event_id,
            ticket_type_id: ticketType.id,
            ticket_number: ticketNumber,
            status: "valid",
          });

          if (!ticketError) {
            ticketsIssued++;
          }
        }

        await supabase
          .from("ticket_types")
          .update({ total_quantity: ticketType.total_quantity - item.quantity })
          .eq("id", ticketType.id);
      }
    }

    await supabase.from("orders").update({ payment_status: "paid" }).eq("id", orderId);

    return { success: true, orderId, message: "Payment verified successfully", ticketsIssued };
  });

function VerifyPage() {
  const { success, message, ticketsIssued } = useLoaderData<VerificationResult>();
  const [isVerifying, setIsVerifying] = useState(true);
  const [result, setResult] = useState<VerificationResult | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reference = params.get("reference");
    const orderId = params.get("orderId");

    if (!reference || !orderId) {
      setResult({ success: false, orderId: "", message: "Invalid verification request" });
      setIsVerifying(false);
      return;
    }

    verifyPaystackPayment({ orderId, reference })
      .then(setResult)
      .catch((err) => setResult({ success: false, orderId, message: err.message }))
      .finally(() => setIsVerifying(false));
  }, []);

  if (isVerifying) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
        <p className="text-muted-foreground">Verifying payment...</p>
      </div>
    );
  }

  const isSuccess = result?.success ?? false;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto">
        <Card>
          <CardContent className="pt-6 text-center">
            {isSuccess ? (
              <>
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <CardTitle className="text-2xl">Payment Verified</CardTitle>
                <p className="text-muted-foreground mt-2 mb-6">{result.message}</p>
                {ticketsIssued && ticketsIssued > 0 && (
                  <div className="mb-6 p-4 bg-green-500/10 rounded-lg">
                    <p className="font-medium text-green-600">
                      <Ticket className="inline h-4 w-4 mr-2" />
                      {ticketsIssued} ticket{ticketsIssued > 1 ? "s" : ""} issued
                    </p>
                  </div>
                )}
              </>
            ) : (
              <>
                <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
                <CardTitle className="text-2xl">Verification Failed</CardTitle>
                <p className="text-muted-foreground mt-2 mb-6">
                  {result?.message || "Unknown error"}
                </p>
              </>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant={isSuccess ? "default" : "outline"}
                className="w-full sm:w-auto"
                onClick={() => (window.location.href = `/account`)}
              >
                {isSuccess ? "View My Tickets" : "Back to Account"}
              </Button>
              <Button
                variant="outline"
                className="w-full sm:w-auto"
                onClick={() => (window.location.href = `/discover`)}
              >
                Browse Events
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <Toaster position="bottom-right" />
    </div>
  );
}

export const Route = createFileRoute("/checkout/$orderId/verify")({
  component: VerifyPage,
});
