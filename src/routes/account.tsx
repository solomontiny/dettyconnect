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
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import {
  getUserTickets,
  getUserOrders,
  getUserProfile,
  updateUserProfileAvatar,
} from "@/lib/neon-queries";
import { getAuthenticatedProfileId, getUserRoles } from "@/lib/authz";
import { useI18n } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n";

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

export const getUserTicketsFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    const profileId = await getAuthenticatedProfileId(context);
    if (!profileId) return [] as TicketWithEvent[];

    return getUserTickets(profileId);
  });

export const getUserOrdersFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    const profileId = await getAuthenticatedProfileId(context);
    if (!profileId) return [] as OrderWithItems[];

    return getUserOrders(profileId);
  });

export const getUserProfileFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    const ctx = context as unknown as { user?: { id: string; email?: string | null } | null };
    const ctxUser = ctx?.user;
    if (!ctxUser?.id) return { profile: null, roles: [], email: undefined };

    const profileId = await getAuthenticatedProfileId(context);
    if (!profileId) return { profile: null, roles: [], email: ctxUser.email ?? undefined };

    const profile = await getUserProfile(profileId);
    const rolesResult = await getUserRoles(context as Parameters<typeof getUserRoles>[0]);

    const email = ctxUser.email ?? profile?.email;

    return { profile, roles: rolesResult.roles ?? [], email: email || undefined };
  });

export const updateUserProfileNameFn = createServerFn({ method: "POST" })
  .validator((data: { profileId: string; fullName: string }) => data)
  .handler(async ({ data }) => {
    const result = await updateUserProfileName(data.profileId, data.fullName);
    return result;
  });

function AccountPage() {
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [newName, setNewName] = useState("");
  const { t, formatPrice } = useI18n();
  const { data: tickets, isLoading: ticketsLoading } = useQuery({
    queryKey: ["user-tickets"],
    queryFn: () => getUserTicketsFn(),
  });

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ["user-orders"],
    queryFn: () => getUserOrdersFn(),
  });

  const { data: profileData, isLoading: profileLoading } = useQuery({
    queryKey: ["user-profile"],
    queryFn: () => getUserProfileFn(),
  });

  const profile = profileData?.profile;
  const roles = profileData?.roles ?? [];
  const email = profileData?.email;

  // Initialize name state from profile
  useEffect(() => {
    setNewName(profile?.full_name || "");
  }, [profile?.full_name]);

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


  const upcomingTickets = tickets?.filter((t) => new Date(t.events.starts_at) > new Date()) ?? [];
  const pastTickets = tickets?.filter((t) => new Date(t.events.starts_at) <= new Date()) ?? [];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">{t("account.title")}</h1>
        <p className="text-muted-foreground mt-1">{t("account.subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-display font-bold mb-2">
                  {t("account.welcomeBack", {
                    name: profile?.full_name || "",
                  })}
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  {t("account.welcomeSubtitle")}
                </p>
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <svg className="h-10 w-10 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-lg">{profile?.full_name || "User"}</p>
                  <p className="text-sm text-muted-foreground">{email || "No email"}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-1 mb-4">
                  {roles.map((role: string) => (
                    <Badge key={role} variant="secondary" className="capitalize">
                      {role}
                    </Badge>
                  ))}
                  {roles.length === 0 && <Badge variant="secondary">customer</Badge>}
                </div>
                {profile?.full_name && (
                  <div className="space-y-3">
                    <label
                      htmlFor="profile-name-update"
                      className="block text-sm text-muted-foreground mb-2"
                    >
                      {t("account.name")}
                    </label>
                    <Input
                      id="profile-name-update"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      disabled={updatingProfile}
                      placeholder={t("account.name")}
                      className="w-full mb-3"
                    />
                    <Button
                      variant="primary"
                      disabled={updatingProfile || newName === (profile?.full_name || "")}
                      onClick={async () => {
                        if (!newName.trim()) return;
                        setUpdatingProfile(true);
                        try {
                          const result = await updateUserProfileNameFn({
                            profileId: profile?.id || "",
                            fullName: newName,
                          });
                          if (result.success) {
                            toast.success("Profile updated successfully");
                            setNewName(newName);
                            // Refresh the profile data
                            await queryClient.invalidateQueries({
                              queryKey: ["user-profile"],
                            });
                          } else {
                            toast.error(result.error || "Failed to update profile");
                          }
                        } catch (err) {
                          toast.error(
                            err instanceof Error ? err.message : "Failed to update profile"
                          );
                        } finally {
                          setUpdatingProfile(false);
                        }
                      }}
                    >
                      {updatingProfile ? "Updating..." : t("account.saveName")}
                    </Button>
                  </div>
                )}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => (window.location.href = "/account/settings")}
                >
                  {t("account.editProfile")}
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
              {t("account.myTickets")}
            </Link>
            <Link
              to="/tickets/$ticketId"
              params={{ ticketId: "00000000-0000-0000-0000-000000000000" }}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent"
            >
              <TicketCheck className="h-4 w-4" />
              {t("account.orders")}
            </Link>
            {roles.includes("organizer") && (
              <Link
                to="/organizer"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent"
              >
                <Calendar className="h-4 w-4" />
                {t("account.organizerDashboard")}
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
                {t("account.adminDashboard")}
              </Link>
            )}
          </nav>
        </aside>

        <main className="lg:col-span-3">
          <Tabs defaultValue="tickets" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="tickets">
                {t("account.tickets")} ({upcomingTickets.length + pastTickets.length})
              </TabsTrigger>
              <TabsTrigger value="orders">
                {t("account.orders")} ({orders?.length ?? 0})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="tickets" className="mt-6">
              {upcomingTickets.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-lg font-semibold mb-4">{t("account.upcomingEvents")}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {upcomingTickets.map((ticket) => (
                      <TicketCard key={ticket.id} ticket={ticket} t={t} formatPrice={formatPrice} />
                    ))}
                  </div>
                </div>
              )}

              {pastTickets.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold mb-4">{t("account.pastEvents")}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {pastTickets.map((ticket) => (
                      <TicketCard key={ticket.id} ticket={ticket} t={t} formatPrice={formatPrice} />
                    ))}
                  </div>
                </div>
              )}

              {tickets?.length === 0 && (
                <div className="text-center py-16">
                  <Ticket className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{t("account.noTicketsYet")}</h3>
                  <p className="text-muted-foreground mb-6">{t("account.startExploring")}</p>
                  <Link to="/discover">
                    <Button className="gap-2">
                      <ArrowRight className="h-4 w-4" />
                      {t("account.browseEvents")}
                    </Button>
                  </Link>
                </div>
              )}
            </TabsContent>

            <TabsContent value="orders" className="mt-6">
              {orders && orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <OrderCard key={order.id} order={order} t={t} formatPrice={formatPrice} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <TicketCheck className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{t("account.noOrdersYet")}</h3>
                  <p className="text-muted-foreground mb-6">{t("account.purchaseHistory")}</p>
                  <Link to="/discover">
                    <Button className="gap-2">
                      <ArrowRight className="h-4 w-4" />
                      {t("account.browseEvents")}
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

function TicketCard({
  ticket,
  t,
  formatPrice,
}: {
  ticket: TicketWithEvent;
  t: (key: TranslationKey) => string;
  formatPrice: (amount: number) => string;
}) {
  const event = ticket.events;
  const ticketType = ticket.ticket_types;
  const isUpcoming = new Date(event.starts_at) > new Date();
  const statusConfig = getStatusBadge(ticket.status);

  return (
    <Link to="/tickets/$ticketId" params={{ ticketId: ticket.id }} className="block">
      <Card className="overflow-hidden transition-all hover:shadow-lg border-border/80 dc-interactive">
        <div className="relative h-40 bg-muted overflow-hidden">
          {event.banner_url ? (
            <img
              src={event.banner_url}
              alt={event.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
              <Ticket className="h-10 w-10 text-muted-foreground" />
            </div>
          )}
          <div className="absolute top-2 left-2">
            <Badge className="bg-primary/90 text-primary-foreground text-xs">
              {event.category}
            </Badge>
          </div>
          {isUpcoming && (
            <div className="absolute top-2 right-2">
              <Badge variant="secondary" className="bg-amber-600/90 text-amber-50 text-xs">
                Upcoming
              </Badge>
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="min-w-0">
              <p className="font-semibold line-clamp-1 truncate">{event.name}</p>
              <p className="text-sm text-muted-foreground">{ticketType.name}</p>
            </div>
            <Badge variant={statusConfig.variant} className="shrink-0">
              {statusConfig.label}
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
            <span>{format(new Date(event.starts_at), "EEE, MMM d, yyyy h:mm a")}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="truncate">
              {event.venue}, {event.city}
            </span>
          </div>
          <div className="mt-3 pt-3 border-t flex items-center justify-between">
            <span className="font-medium text-primary">{formatPrice(ticketType.price_ngn)}</span>
            <span className="font-mono text-xs text-muted-foreground">{ticket.ticket_number}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function OrderCard({
  order,
  t,
  formatPrice,
}: {
  order: OrderWithItems;
  t: (key: TranslationKey) => string;
  formatPrice: (amount: number) => string;
}) {
  const event = order.events;
  const statusConfig: Record<
    string,
    { variant: "default" | "secondary" | "destructive" | "outline"; label: string }
  > = {
    paid: { variant: "default", label: t("status.paid") },
    pending: { variant: "outline", label: t("status.pending") },
    failed: { variant: "destructive", label: t("status.failed") },
    expired: { variant: "secondary", label: t("status.expired") },
    refunded: { variant: "secondary", label: t("status.refunded") },
  };
  const config = statusConfig[order.payment_status] ?? {
    variant: "outline",
    label: order.payment_status,
  };

  return (
    <Card className="border-border/80 hover:shadow-md transition-shadow dc-interactive">
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold truncate">{event.name}</p>
              <p className="text-sm text-muted-foreground truncate">
                {format(new Date(event.starts_at), "EEE, MMM d, yyyy")} • {event.venue},{" "}
                {event.city}
              </p>
            </div>
          </div>
          <div className="flex flex-col md:items-end gap-2 text-right md:text-right">
            <Badge variant={config.variant} className="w-fit mx-auto md:mx-0">
              {config.label}
            </Badge>
            <p className="font-semibold text-lg text-primary">{formatPrice(order.amount_ngn)}</p>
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
              <Badge key={i} variant="secondary" className="gap-1">
                <Ticket className="h-3 w-3" />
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
});
