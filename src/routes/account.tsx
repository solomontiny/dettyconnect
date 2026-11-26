import { Link, useLoaderData, createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  MapPin,
  Ticket,
  QrCode,
  Loader2,
  ArrowRight,
  TicketCheck,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { requireAuth, assertAuthorized, getUserRoles, type AuthContext } from "@/lib/authz";

interface TicketWithEvent {
  id: string;
  ticket_number: string;
  status: string;
  created_at: string;
  event_id: string;
  ticket_type_id: string;
  events: {
    id: string;
    name: string;
    slug: string;
    starts_at: string;
    ends_at: string | null;
    venue: string;
    city: string;
    banner_url: string | null;
    category: string;
  };
  ticket_types: {
    name: string;
    price_ngn: number;
  };
}

interface OrderWithItems {
  id: string;
  amount_ngn: number;
  payment_status: string;
  created_at: string;
  transaction_reference: string;
  events: {
    id: string;
    name: string;
    slug: string;
    starts_at: string;
    venue: string;
    city: string;
  };
  order_items: Array<{
    quantity: number;
    unit_price_ngn: number;
    ticket_types: {
      name: string;
    };
  }>;
}

export const getUserTickets = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    const authResult = await requireAuth(context as AuthContext | undefined);
    if (!authResult.authorized) return [] as TicketWithEvent[];

    const { data, error } = await supabase
      .from("tickets")
      .select(
        `
        *,
        events (id, name, slug, starts_at, ends_at, venue, city, banner_url, category),
        ticket_types (name, price_ngn)
      `,
      )
      .eq("user_id", context!.userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data as TicketWithEvent[];
  });

export const getUserOrders = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    const authResult = await requireAuth(context as AuthContext | undefined);
    if (!authResult.authorized) return [] as OrderWithItems[];

    const { data, error } = await supabase
      .from("orders")
      .select(
        `
        *,
        events (id, name, slug, starts_at, venue, city),
        order_items (quantity, unit_price_ngn, ticket_types (name))
      `,
      )
      .eq("user_id", context!.userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data as OrderWithItems[];
  });

export const getUserProfile = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    const authResult = await requireAuth(context as AuthContext | undefined);
    if (!authResult.authorized) return { profile: null, roles: [], email: undefined };

    const supabase = context?.supabase;
    if (!supabase) throw new Error("Supabase client not available");

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", context!.userId)
      .single();

    if (profileError) throw profileError;

    const { data: rolesData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context!.userId);

    const claims = (context as AuthContext | undefined)?.claims ?? {};
    const email = claims["email"] as string | undefined;

    return { profile, roles: rolesData?.map((r: { role: string }) => r.role) ?? [], email };
  });

function AccountPage() {
  const { data: tickets, isLoading: ticketsLoading } = useQuery({
    queryKey: ["user-tickets"],
    queryFn: () => getUserTickets(),
  });

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ["user-orders"],
    queryFn: () => getUserOrders(),
  });

  const { data: profileData, isLoading: profileLoading } = useQuery({
    queryKey: ["user-profile"],
    queryFn: () => getUserProfile(),
  });

  if (profileLoading || ticketsLoading || ordersLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <div className="h-4 bg-muted rounded w-1/2 mb-4" />
                  <div className="h-32 bg-muted rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const profile = profileData?.profile;
  const roles = profileData?.roles ?? [];
  const email = profileData?.email;

  const upcomingTickets = tickets?.filter((t) => new Date(t.events.starts_at) > new Date()) ?? [];
  const pastTickets = tickets?.filter((t) => new Date(t.events.starts_at) <= new Date()) ?? [];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">My Account</h1>
        <p className="text-muted-foreground mt-1">Manage your tickets, orders, and profile</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <svg className="h-10 w-10 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-lg">{profile?.full_name || "User"}</p>
                  <p className="text-sm text-muted-foreground">{email || "No email"}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-1">
                  {roles.map((role) => (
                    <Badge key={role} variant="secondary" className="capitalize">
                      {role}
                    </Badge>
                  ))}
                  {roles.length === 0 && <Badge variant="secondary">customer</Badge>}
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => (window.location.href = "/account/settings")}
                >
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>

          <nav className="mt-6 space-y-1" aria-label="Account navigation">
            <Link
              to="/account"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors bg-primary text-primary-foreground"
            >
              <Ticket className="h-4 w-4" />
              My Tickets
            </Link>
            <Link
              to="/tickets/$ticketId"
              params={{ ticketId: "00000000-0000-0000-0000-000000000000" }}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent"
            >
              <TicketCheck className="h-4 w-4" />
              Order History
            </Link>
            {roles.includes("organizer") && (
              <Link
                to="/organizer"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent"
              >
                <Calendar className="h-4 w-4" />
                Organizer Dashboard
              </Link>
            )}
            {roles.includes("admin") && (
              <Link
                to="/admin"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                Admin Dashboard
              </Link>
            )}
          </nav>
        </aside>

        <main className="lg:col-span-3">
          <Tabs defaultValue="tickets" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="tickets">
                My Tickets ({upcomingTickets.length + pastTickets.length})
              </TabsTrigger>
              <TabsTrigger value="orders">Order History ({orders?.length ?? 0})</TabsTrigger>
            </TabsList>

            <TabsContent value="tickets" className="mt-6">
              {upcomingTickets.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-lg font-semibold mb-4">Upcoming Events</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {upcomingTickets.map((ticket) => (
                      <TicketCard key={ticket.id} ticket={ticket} />
                    ))}
                  </div>
                </div>
              )}

              {pastTickets.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold mb-4">Past Events</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {pastTickets.map((ticket) => (
                      <TicketCard key={ticket.id} ticket={ticket} />
                    ))}
                  </div>
                </div>
              )}

              {tickets?.length === 0 && (
                <div className="text-center py-16">
                  <Ticket className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No tickets yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Start exploring events to get your first ticket!
                  </p>
                  <Link to="/discover">
                    <Button className="gap-2">
                      <ArrowRight className="h-4 w-4" />
                      Browse Events
                    </Button>
                  </Link>
                </div>
              )}
            </TabsContent>

            <TabsContent value="orders" className="mt-6">
              {orders && orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <TicketCheck className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Your purchase history will appear here.
                  </p>
                  <Link to="/discover">
                    <Button className="gap-2">
                      <ArrowRight className="h-4 w-4" />
                      Browse Events
                    </Button>
                  </Link>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

function getStatusBadge(status: string) {
  const config: Record<
    string,
    { variant: "default" | "secondary" | "destructive" | "outline"; label: string }
  > = {
    valid: { variant: "default", label: "Valid" },
    used: { variant: "secondary", label: "Used" },
    cancelled: { variant: "destructive", label: "Cancelled" },
    pending_payment: { variant: "outline", label: "Pending Payment" },
  };
  return config[status] ?? { variant: "outline", label: status };
}

function TicketCard({ ticket }: { ticket: TicketWithEvent }) {
  const event = ticket.events;
  const ticketType = ticket.ticket_types;
  const isUpcoming = new Date(event.starts_at) > new Date();
  const statusConfig = getStatusBadge(ticket.status);

  return (
    <Link to="/tickets/$ticketId" params={{ ticketId: ticket.id }} className="block">
      <Card className="overflow-hidden transition-all hover:shadow-lg">
        <div className="relative h-40 bg-muted overflow-hidden">
          {event.banner_url ? (
            <img src={event.banner_url} alt={event.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
              <Ticket className="h-10 w-10 text-muted-foreground" />
            </div>
          )}
          <div className="absolute top-2 left-2">
            <Badge className="bg-primary/90 text-primary-foreground">{event.category}</Badge>
          </div>
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="font-semibold line-clamp-1">{event.name}</p>
              <p className="text-sm text-muted-foreground">{ticketType.name}</p>
            </div>
            <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Calendar className="h-3.5 w-3.5" />
            <span>{format(new Date(event.starts_at), "EEE, MMM d, yyyy h:mm a")}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            <span className="truncate">
              {event.venue}, {event.city}
            </span>
          </div>
          <div className="mt-3 pt-3 border-t flex items-center justify-between">
            <span className="font-medium text-primary">
              {ticketType.price_ngn === 0 ? "Free" : `₦${ticketType.price_ngn.toLocaleString()}`}
            </span>
            <span className="font-mono text-sm">{ticket.ticket_number}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function OrderCard({ order }: { order: OrderWithItems }) {
  const event = order.events;
  const statusConfig: Record<
    string,
    { variant: "default" | "secondary" | "destructive" | "outline"; label: string }
  > = {
    paid: { variant: "default", label: "Paid" },
    pending: { variant: "outline", label: "Pending" },
    failed: { variant: "destructive", label: "Failed" },
    expired: { variant: "secondary", label: "Expired" },
    refunded: { variant: "secondary", label: "Refunded" },
  };
  const config = statusConfig[order.payment_status] ?? {
    variant: "outline",
    label: order.payment_status,
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
              <Calendar className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold">{event.name}</p>
              <p className="text-sm text-muted-foreground">
                {format(new Date(event.starts_at), "EEE, MMM d, yyyy")} • {event.venue},{" "}
                {event.city}
              </p>
            </div>
          </div>
          <div className="flex flex-col md:items-end gap-2">
            <Badge variant={config.variant}>{config.label}</Badge>
            <p className="font-semibold text-lg text-primary">
              ₦{order.amount_ngn.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">{order.transaction_reference}</p>
            <p className="text-xs text-muted-foreground">
              {format(new Date(order.created_at), "MMM d, yyyy")}
            </p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t">
          <p className="text-sm text-muted-foreground mb-2">Tickets in this order:</p>
          <div className="flex flex-wrap gap-2">
            {order.order_items.map((item, i) => (
              <Badge key={i} variant="secondary">
                {item.ticket_types.name} × {item.quantity}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "My Tickets & Account | DETTYCONNECT" },
      {
        name: "description",
        content: "Review your DETTYCONNECT account, orders, and ticket details.",
      },
      { property: "og:title", content: "My Tickets & Account | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Review your DETTYCONNECT account, orders, and ticket details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AccountPage,
  beforeLoad: async ({ context }) => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      throw { redirect: "/login" };
    }
  },
});
