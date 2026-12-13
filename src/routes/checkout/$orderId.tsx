import { Link, useParams, useLoaderData, createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Loader2,
  CreditCard,
  CheckCircle,
  AlertCircle,
  Ticket,
  Clock,
  MapPin,
  Calendar,
  Shield,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import {
  requireAuth,
  requireOrderOwnership,
  assertAuthorized,
  getAuthenticatedProfileId,
  type AuthContext,
} from "@/lib/authz";
import { getOrderForCheckout, initializePaystackPayment, getOrderById } from "@/lib/neon-queries";

interface OrderWithDetails {
  id: string;
  amount_ngn: number;
  payment_status: string;
  transaction_reference: string;
  created_at: string;
  user_id: string;
  event_id: string;
  events: {
    id: string;
    name: string;
    slug: string;
    starts_at: string;
    ends_at: string | null;
    venue: string;
    category: string;
    city: string;
    banner_url: string | null;
  };
  order_items: Array<{
    quantity: number;
    unit_price_ngn: number;
    ticket_types: {
      id: string;
      name: string;
    };
  }>;
}

export const getOrderForCheckoutFn = createServerFn({ method: "GET" })
  .validator((orderId: string) => orderId)
  .handler(async ({ data: orderId, context }) => {
    const authResult = await requireAuth(context as AuthContext | undefined);
    assertAuthorized(authResult);

    const ownershipResult = await requireOrderOwnership(
      context as AuthContext | undefined,
      orderId,
    );
    assertAuthorized(ownershipResult);

    const profileId = await getAuthenticatedProfileId(context);
    if (!profileId) throw new Error("Authentication required");

    const order = await getOrderForCheckout(orderId, profileId);
    if (!order) throw new Error("Order not found");
    return order;
  });

export const initializePaystackPaymentFn = createServerFn({ method: "POST" })
  .validator((data: { orderId: string; email: string; origin: string }) => data)
  .handler(async ({ data, context }) => {
    const authResult = await requireAuth(context as AuthContext | undefined);
    assertAuthorized(authResult);

    const { orderId, email, origin } = data;

    const ownershipResult = await requireOrderOwnership(
      context as AuthContext | undefined,
      orderId,
    );
    assertAuthorized(ownershipResult);

    function getEnv(key: string): string | undefined {
      if (typeof globalThis !== "undefined" && globalThis.__env__?.[key]) {
        return globalThis.__env__[key] as string;
      }
      return process.env[key];
    }

    const paystackSecret = getEnv("PAYSTACK_SECRET_KEY");
    if (!paystackSecret) {
      throw new Error("Payment configuration error");
    }

    const order = await getOrderById(orderId);
    if (!order) throw new Error("Order not found");

    const result = await initializePaystackPayment(orderId, email, origin, paystackSecret);
    return result;
  });

function CheckoutPage() {
  const params = useParams({ from: "/checkout/$orderId", strict: true });
  const { orderId } = params;

  const {
    data: order,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["checkout-order", orderId],
    queryFn: () => getOrderForCheckoutFn({ data: orderId }) as Promise<OrderWithDetails | null>,
    enabled: !!orderId,
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentInitialized, setPaymentInitialized] = useState(false);

  const initializePaystack = async () => {
    if (!order) return;

    setIsProcessing(true);
    try {
      const profileRes = await fetch(`/api/user/profile`, {
        headers: { "Content-Type": "application/json" },
      });
      const profile = await profileRes.json();

      const origin = window.location.origin;

      const result = await initializePaystackPaymentFn({
        data: {
          orderId,
          email: profile?.email || "",
          origin,
        },
      });

      if (result.authorizationUrl) {
        setPaymentInitialized(true);
        window.location.href = result.authorizationUrl;
      } else {
        toast.error("Failed to initialize payment");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to initialize payment");
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="dc-container py-16 text-center">
        <div className="mb-4 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
            <Loader2 className="h-6 w-6 text-primary" />
          </div>
        </div>
        <p className="text-muted-foreground">Loading order details...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="dc-container py-16 text-center">
        <div className="mb-4 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertCircle className="h-8 w-8 text-destructive/50" />
          </div>
        </div>
        <h1 className="font-display text-2xl font-bold mb-2">Order Not Found</h1>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          The order you're looking for doesn't exist or you don't have access to it.
        </p>
        <Link to="/account">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Account
          </Button>
        </Link>
      </div>
    );
  }

  const event = order.events;
  const items = order.order_items;
  const isPaid = order.payment_status === "paid";

  return (
    <div className="dc-container py-8 md:py-12">
      <div className="mb-8">
        <Link
          to="/account"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 dc-interactive"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Account
        </Link>
        <h1 className="font-display text-2xl md:text-3xl font-bold">Checkout</h1>
        <p className="text-muted-foreground mt-1">Complete your purchase for {event.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-sm border-border/80">
            <CardHeader className="pb-4">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="min-w-0">
                  <Badge variant="secondary" className="mb-2 w-fit text-xs">
                    {event.category || "Event"}
                  </Badge>
                  <CardTitle className="font-display text-lg md:text-xl truncate">
                    {event.name}
                  </CardTitle>
                </div>
                {event.banner_url && (
                  <img
                    src={event.banner_url}
                    alt={event.name}
                    className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg flex-shrink-0"
                    onError={(error) => {
                      error.currentTarget.style.display = "none";
                    }}
                  />
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg dc-interactive">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">
                    {format(new Date(event.starts_at), "EEEE, MMMM d, yyyy")}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(event.starts_at), "h:mm a")} -{" "}
                    {event.ends_at ? format(new Date(event.ends_at), "h:mm a") : "TBA"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg dc-interactive">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{event.venue}</p>
                  <p className="text-sm text-muted-foreground">{event.city}</p>
                </div>
              </div>

              <Separator className="my-2" />

              <h3 className="font-semibold text-sm uppercase tracking-[0.1em] text-muted-foreground">
                Tickets
              </h3>
              <div className="space-y-2">
                {items.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-muted/30 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Ticket className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{item.ticket_types.name}</p>
                        <p className="text-sm text-muted-foreground">× {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-medium text-base">
                      ₦{(item.unit_price_ngn * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-border/80">
            <CardHeader className="pb-4">
              <CardTitle className="font-semibold text-lg flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <CreditCard className="h-4 w-4 text-primary" />
                </div>
                Payment Method
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <Button
                onClick={initializePaystack}
                disabled={isProcessing || isPaid || paymentInitialized}
                className="w-full gap-3"
                size="lg"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CreditCard className="h-5 w-5 text-primary" />
                </div>
                <span className="text-base font-medium flex-1 text-left">
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin mr-2" />
                      Initializing Paystack...
                    </>
                  ) : isPaid ? (
                    <>
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Already Paid
                    </>
                  ) : paymentInitialized ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin mr-2" />
                      Redirecting to Paystack...
                    </>
                  ) : (
                    `Pay ₦${order.amount_ngn.toLocaleString()} with Paystack`
                  )}
                </span>
              </Button>

              {isPaid && (
                <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <div className="flex items-center gap-3 text-green-600 dark:text-green-400">
                    <CheckCircle className="h-5 w-5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Payment confirmed!</p>
                      <p className="text-sm">
                        Your tickets have been issued. Check the{" "}
                        <Link to="/account" className="underline">
                          My Tickets
                        </Link>{" "}
                        section.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-4 w-4 text-primary" />
                  </div>
                  <span>Secure payment powered by Paystack</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-4 w-4 text-primary" />
                  </div>
                  <span>Payment session expires in 30 minutes</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Ticket className="h-4 w-4 text-primary" />
                  </div>
                  <span>Tickets delivered instantly after payment</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="self-start lg:sticky lg:top-24 shadow-xl border-border/80 bg-white/95 backdrop-blur-sm">
            <CardHeader className="pb-4 border-b border-border/80">
              <CardTitle className="font-semibold text-lg flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Ticket className="h-4 w-4 text-primary" />
                </div>
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <div className="space-y-3">
                {items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-muted-foreground truncate pr-2">
                      {item.ticket_types.name} × {item.quantity}
                    </span>
                    <span className="font-medium whitespace-nowrap">
                      ₦{(item.unit_price_ngn * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span className="text-primary">₦{order.amount_ngn.toLocaleString()}</span>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Includes all fees. No hidden charges.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Toaster position="bottom-right" />
    </div>
  );
}

export const Route = createFileRoute("/checkout/$orderId")({
  head: () => ({
    meta: [
      { title: "Ticket Checkout | DETTYCONNECT" },
      {
        name: "description",
        content: "Review your event order and continue through the DETTYCONNECT checkout flow.",
      },
      { property: "og:title", content: "Ticket Checkout | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Review your event order and continue through the DETTYCONNECT checkout flow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});
