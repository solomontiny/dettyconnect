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
import {
  requireAuth,
  requireOrderOwnership,
  assertAuthorized,
  type AuthContext,
} from "@/lib/authz";

interface VerificationResult {
  success: boolean;
  orderId: string;
  message: string;
  ticketsIssued?: number;
}

export const verifyPaystackPayment = createServerFn({ method: "POST" })
  .validator((data: { orderId: string; reference: string }) => data)
  .handler(async ({ data, context }) => {
    const { orderId, reference } = data;

    const authResult = await requireAuth(context as AuthContext | undefined);
    assertAuthorized(authResult);

    const ownershipResult = await requireOrderOwnership(
      context as AuthContext | undefined,
      orderId,
    );
    assertAuthorized(ownershipResult);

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

    const paystackSecret = context?.env?.PAYSTACK_SECRET_KEY ?? process.env["PAYSTACK_SECRET_KEY"];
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

    // Atomic payment processing via database RPC
    const { data: rpcResult, error: rpcError } = await supabase.rpc("process_payment_atomic", {
      p_order_id: orderId,
      p_provider_reference: reference,
      p_provider: "paystack",
    });

    if (rpcError) {
      console.error("[Verify] RPC error:", rpcError);
      return { success: false, orderId, message: "Payment processing failed" };
    }

    const rpcData = rpcResult as { success: boolean; message: string; tickets_issued: number };

    if (!rpcData.success) {
      // Check if it's an "already processed" case
      if (
        rpcData.message === "Already processed" ||
        rpcData.message === "Payment already verified" ||
        rpcData.message === "Payment already processed"
      ) {
        return { success: true, orderId, message: rpcData.message, ticketsIssued: 0 };
      }
      console.error("[Verify] Payment processing failed:", rpcData.message);
      return { success: false, orderId, message: rpcData.message };
    }

    return {
      success: true,
      orderId,
      message: "Payment verified successfully",
      ticketsIssued: rpcData.tickets_issued,
    };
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
  head: () => ({
    meta: [
      { title: "Payment Status | DETTYCONNECT" },
      {
        name: "description",
        content: "Check the result of your DETTYCONNECT event order payment.",
      },
      { property: "og:title", content: "Payment Status | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Check the result of your DETTYCONNECT event order payment.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VerifyPage,
});
