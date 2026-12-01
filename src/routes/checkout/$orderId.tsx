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

    const order = await getOrderForCheckout(orderId, context!.userId);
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
      <div className="container mx-auto px-4 py-16 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
        <p className="text-muted-foreground">Loading order details...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <AlertCircle className="h-16 w-16 text-destructive/50 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Order Not Found</h1>
        <p className="text-muted-foreground mb-6">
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
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <Link
          to="/account"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Account
        </Link>
        <h1 className="font-display text-2xl md:text-3xl font-bold">Checkout</h1>
        <p className="text-muted-foreground mt-1">Complete your purchase for {event.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="transition-shadow hover:shadow-lg">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <Badge variant="secondary" className="mb-2 w-fit">
                    {event.category || "Event"}
                  </Badge>
                  <CardTitle className="text-lg md:text-xl">{event.name}</CardTitle>
                </div>
                {event.banner_url && (
                  <img
                    src={event.banner_url}
                    alt={event.name}
                    className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg flex-shrink-0"
                  />
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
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
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-medium">{event.venue}</p>
                  <p className="text-sm text-muted-foreground">{event.city}</p>
                </div>
              </div>

              <Separator />

              <h3 className="font-semibold">Tickets</h3>
              <div className="space-y-3">
                {items.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-muted/30 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <Ticket className="h-5 w-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-medium">{item.ticket_types.name}</p>
                        <p className="text-sm text-muted-foreground">× {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-medium text-sm sm:text-base">
                      ₦{(item.unit_price_ngn * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="transition-shadow hover:shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Payment Method</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <Button
                onClick={initializePaystack}
                disabled={isProcessing || isPaid || paymentInitialized}
                className="w-full gap-2"
                size="lg"
              >
                <CreditCard className="h-5 w-5" />
                {isProcessing ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Initializing Paystack...
                  </>
                ) : isPaid ? (
                  <>
                    <CheckCircle className="h-5 w-5" />
                    Already Paid
                  </>
                ) : paymentInitialized ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Redirecting to Paystack...
                  </>
                ) : (
                  `Pay ₦${order.amount_ngn.toLocaleString()} with Paystack`
                )}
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
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 flex-shrink-0" />
                  <span>Secure payment powered by Paystack</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 flex-shrink-0" />
                  <span>Payment session expires in 30 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Ticket className="h-4 w-4 flex-shrink-0" />
                  <span>Tickets delivered instantly after payment</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-20 lg:top-24 transition-shadow hover:shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <div className="space-y-2">
                {items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-muted-foreground truncate pr-2">
                      {item.ticket_types.name} × {item.quantity}
                    </span>
                    <span className="font-medium whitespace-nowrap">₦{(item.unit_price_ngn * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <Separator />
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
  beforeLoad: async ({ context }) => {
    const session = await (await import("@/lib/auth")).auth.api.getSession({
      headers: (context as any)?.request?.headers || new Headers(),
    });
    if (!session) {
      throw { redirect: "/login" };
    }
  },
});