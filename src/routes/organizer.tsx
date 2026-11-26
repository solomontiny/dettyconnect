import { Link, useLoaderData, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  MapPin,
  Ticket,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Loader2,
  Users,
  DollarSign,
  TrendingUp,
  FileText,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import {
  requireOrganizer,
  requireOrganizerOwnership,
  assertAuthorized,
  getOrganizerId,
  type AuthContext,
} from "@/lib/authz";

interface OrganizerEvent {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  banner_url: string | null;
  starts_at: string;
  ends_at: string | null;
  venue: string;
  address: string;
  city: string;
  status: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
  ticket_types: Array<{
    id: string;
    name: string;
    price_ngn: number;
    total_quantity: number;
    max_per_customer: number;
    sales_start_at: string | null;
    sales_end_at: string | null;
  }>;
  _count: {
    tickets: number;
    orders: number;
  };
  revenue: number;
}

export const getOrganizerEvents = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    const authResult = await requireOrganizer(context as AuthContext | undefined);
    if (!authResult.authorized) return [] as OrganizerEvent[];

    const organizerId = await getOrganizerId(context as AuthContext);
    if (!organizerId.organizerId) return [] as OrganizerEvent[];

    const { data: events, error } = await supabase
      .from("events")
      .select(
        `
        *,
        ticket_types (id, name, price_ngn, total_quantity, max_per_customer, sales_start_at, sales_end_at),
        orders (id, amount_ngn, payment_status),
        tickets (id)
      `,
      )
      .eq("organizer_id", organizerId.organizerId)
      .order("created_at", { ascending: false });

    if (error) throw error;

    return (
      events as Array<{
        _count?: { tickets: number; orders: number };
        revenue?: number;
        tickets?: unknown[];
        orders?: Array<{ payment_status: string; amount_ngn: number }>;
      }>
    ).map((e) => ({
      ...e,
      _count: {
        tickets: e.tickets?.length ?? 0,
        orders: e.orders?.length ?? 0,
      },
      revenue:
        e.orders
          ?.filter((o) => o.payment_status === "paid")
          .reduce((sum, o) => sum + o.amount_ngn, 0) ?? 0,
    })) as OrganizerEvent[];
  });

export const getOrganizerStats = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    const authResult = await requireOrganizer(context as AuthContext | undefined);
    if (!authResult.authorized)
      return { totalEvents: 0, publishedEvents: 0, totalTickets: 0, totalRevenue: 0 };

    const organizerId = await getOrganizerId(context as AuthContext);
    if (!organizerId.organizerId)
      return { totalEvents: 0, publishedEvents: 0, totalTickets: 0, totalRevenue: 0 };

    const { data: events } = await supabase
      .from("events")
      .select("id, status, tickets (id), orders (amount_ngn, payment_status)")
      .eq("organizer_id", organizerId.organizerId);

    const totalEvents = events?.length ?? 0;
    const publishedEvents = events?.filter((e) => e.status === "published").length ?? 0;
    const totalTickets = events?.reduce((sum, e) => sum + (e.tickets?.length ?? 0), 0) ?? 0;
    const totalRevenue =
      events?.reduce(
        (sum, e) =>
          sum +
          (e.orders
            ?.filter((o) => o.payment_status === "paid")
            .reduce((s, o) => s + o.amount_ngn, 0) ?? 0),
        0,
      ) ?? 0;

    return { totalEvents, publishedEvents, totalTickets, totalRevenue };
  });

export const createEvent = createServerFn({ method: "POST" })
  .validator((data: Record<string, unknown>) => data)
  .handler(async ({ data, context }) => {
    const authResult = await requireOrganizer(context as AuthContext | undefined);
    assertAuthorized(authResult);

    const organizerResult = await getOrganizerId(context as AuthContext);
    if (!organizerResult.organizerId) throw new Error("Not an organizer");

    const slug =
      data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString(36);

    const { data: event, error } = await supabase
      .from("events")
      .insert({
        organizer_id: organizerResult.organizerId,
        name: data.name,
        slug,
        description: data.description,
        category: data.category,
        starts_at: data.starts_at,
        ends_at: data.ends_at,
        venue: data.venue,
        address: data.address,
        city: data.city,
        status: "draft",
      })
      .select()
      .single();

    if (error) throw error;

    return event;
  });

export const updateEvent = createServerFn({ method: "POST" })
  .validator((data: Record<string, unknown>) => data)
  .handler(async ({ data, context }) => {
    const authResult = await requireOrganizer(context as AuthContext | undefined);
    assertAuthorized(authResult);

    const { id, ...updates } = data;

    const ownershipResult = await requireOrganizerOwnership(context as AuthContext | undefined, id);
    assertAuthorized(ownershipResult);

    const { data: event, error } = await supabase
      .from("events")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return event;
  });

export const deleteEvent = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => data)
  .handler(async ({ data, context }) => {
    const authResult = await requireOrganizer(context as AuthContext | undefined);
    assertAuthorized(authResult);

    const ownershipResult = await requireOrganizerOwnership(
      context as AuthContext | undefined,
      data.id,
    );
    assertAuthorized(ownershipResult);

    const { error } = await supabase.from("events").delete().eq("id", data.id);

    if (error) throw error;
    return { success: true };
  });

function OrganizerDashboard() {
  const { data: events, isLoading: eventsLoading } = useQuery({
    queryKey: ["organizer-events"],
    queryFn: () => getOrganizerEvents(),
  });

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["organizer-stats"],
    queryFn: () => getOrganizerStats(),
  });

  const [activeTab, setActiveTab] = useState("events");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<OrganizerEvent | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    starts_at: "",
    ends_at: "",
    venue: "",
    address: "",
    city: "Lagos",
  });

  const categories = [
    "Music",
    "Food & Drink",
    "Technology",
    "Arts",
    "Sports",
    "Business",
    "Networking",
    "Festival",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingEvent) {
        await updateEvent({ id: editingEvent.id, ...formData });
        toast.success("Event updated!");
      } else {
        await createEvent(formData);
        toast.success("Event created! Add ticket types next.");
      }
      setCreateDialogOpen(false);
      setEditingEvent(null);
      setFormData({
        name: "",
        description: "",
        category: "",
        starts_at: "",
        ends_at: "",
        venue: "",
        address: "",
        city: "Lagos",
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to save event");
    }
  };

  const handleEdit = (event: OrganizerEvent) => {
    setEditingEvent(event);
    setFormData({
      name: event.name,
      description: event.description,
      category: event.category,
      starts_at: event.starts_at.slice(0, 16),
      ends_at: event.ends_at?.slice(0, 16) || "",
      venue: event.venue,
      address: event.address,
      city: event.city,
    });
    setCreateDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return;
    try {
      await deleteEvent({ id });
      toast.success("Event deleted");
    } catch (error) {
      toast.error("Failed to delete event");
    }
  };

  const statusConfig: Record<
    string,
    { variant: "default" | "secondary" | "destructive" | "outline"; label: string }
  > = {
    draft: { variant: "outline", label: "Draft" },
    pending: { variant: "secondary", label: "Pending Review" },
    published: { variant: "default", label: "Published" },
    cancelled: { variant: "destructive", label: "Cancelled" },
    rejected: { variant: "destructive", label: "Rejected" },
  };

  if (statsLoading || eventsLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <div className="h-8 bg-muted rounded w-1/2 mb-2" />
                  <div className="h-12 bg-muted rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="h-64 bg-muted rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold">Organizer Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your events and track performance</p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create Event
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingEvent ? "Edit Event" : "Create New Event"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 p-4">
              <div className="space-y-2">
                <Label htmlFor="name">Event Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <textarea
                  id="description"
                  className="w-full min-h-[100px] p-3 border rounded-md"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(v) => setFormData({ ...formData, category: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="starts_at">Start Date & Time</Label>
                  <Input
                    id="starts_at"
                    type="datetime-local"
                    value={formData.starts_at}
                    onChange={(e) => setFormData({ ...formData, starts_at: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ends_at">End Date & Time</Label>
                  <Input
                    id="ends_at"
                    type="datetime-local"
                    value={formData.ends_at}
                    onChange={(e) => setFormData({ ...formData, ends_at: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="venue">Venue</Label>
                <Input
                  id="venue"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setCreateDialogOpen(false);
                    setEditingEvent(null);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={eventsLoading}>
                  {editingEvent ? "Update Event" : "Create Event"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Events</p>
                <p className="text-3xl font-bold">{stats?.totalEvents ?? 0}</p>
              </div>
              <FileText className="h-10 w-10 text-muted-foreground/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Published</p>
                <p className="text-3xl font-bold">{stats?.publishedEvents ?? 0}</p>
              </div>
              <Eye className="h-10 w-10 text-muted-foreground/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tickets Sold</p>
                <p className="text-3xl font-bold">{stats?.totalTickets ?? 0}</p>
              </div>
              <Ticket className="h-10 w-10 text-primary/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenue</p>
                <p className="text-3xl font-bold">₦{(stats?.totalRevenue ?? 0).toLocaleString()}</p>
              </div>
              <DollarSign className="h-10 w-10 text-primary/50" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="events" onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="events">My Events</TabsTrigger>
          <TabsTrigger value="tickets">Tickets</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="events" className="mt-6">
          {events && events.length > 0 ? (
            <div className="space-y-4">
              {events.map((event) => {
                const config = statusConfig[event.status] ?? {
                  variant: "outline",
                  label: event.status,
                };
                return (
                  <Card key={event.id}>
                    <CardContent className="pt-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                            {event.banner_url ? (
                              <img
                                src={event.banner_url}
                                alt={event.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <FileText className="h-8 w-8 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{event.name}</h3>
                              <Badge variant={config.variant}>{config.label}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {format(new Date(event.starts_at), "EEE, MMM d, yyyy h:mm a")}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {event.venue}, {event.city}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>🎫 {event._count.tickets} tickets</span>
                          <span>💰 ₦{event.revenue.toLocaleString()}</span>
                          <div className="flex items-center gap-2">
                            <Link to={`/organizer/events/${event.id}/tickets`}>
                              <Button variant="ghost" size="sm" className="gap-1">
                                <Ticket className="h-3.5 w-3.5" />
                                Tickets
                              </Button>
                            </Link>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="gap-1"
                              onClick={() => handleEdit(event)}
                            >
                              <Edit className="h-3.5 w-3.5" />
                              Edit
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="gap-1 text-destructive"
                              onClick={() => handleDelete(event.id)}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <FileText className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No events yet</h3>
              <p className="text-muted-foreground mb-6">
                Create your first event to start selling tickets
              </p>
              <Button onClick={() => setCreateDialogOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Event
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="tickets" className="mt-6">
          <div className="text-center py-16">
            <Ticket className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Ticket Management</h3>
            <p className="text-muted-foreground mb-6">
              Select an event from the Events tab to manage its ticket types
            </p>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <div className="text-center py-16">
            <TrendingUp className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Analytics</h3>
            <p className="text-muted-foreground mb-6">Detailed analytics coming soon</p>
          </div>
        </TabsContent>
      </Tabs>

      <Toaster position="bottom-right" />
    </div>
  );
}

export const Route = createFileRoute("/organizer")({
  head: () => ({
    meta: [
      { title: "Organizer Dashboard | DETTYCONNECT" },
      {
        name: "description",
        content: "Manage your DETTYCONNECT events, attendees, and organizer activity.",
      },
      { property: "og:title", content: "Organizer Dashboard | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Manage your DETTYCONNECT events, attendees, and organizer activity.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrganizerDashboard,
  beforeLoad: async ({ context }) => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      throw { redirect: "/login" };
    }
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", session.user.id);
    if (!roles?.some((r) => r.role === "organizer" || r.role === "admin")) {
      throw { redirect: "/organizer/apply" };
    }
  },
});
