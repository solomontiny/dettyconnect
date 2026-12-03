import { Link, useLoaderData, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { createServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { getOrganizerEvents, getOrganizerStats, createEvent, updateEvent, deleteEvent } from "@/lib/neon-queries";
import { motion, AnimatePresence } from "framer-motion";
import { getRequest } from "@tanstack/react-start/server";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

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

// Helper to get authenticated organizer profile ID (UUID)
async function getOrganizerUserId(): Promise<string | null> {
  const request = getRequest();
  if (!request?.headers) return null;

  const auth = await getAuth(request);
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session?.user) return null;

  if (!db) return null;

  try {
    const profileResult = await db.execute(sql`
      SELECT upm.profile_id, ur.role
      FROM user_profile_map upm
      JOIN user_roles ur ON ur.user_id = upm.profile_id
      WHERE upm.user_id = ${session.user.id}
    `);
    const isOrganizer =
      profileResult.rows?.some(
        (r: Record<string, unknown>) => r["role"] === "organizer" || r["role"] === "admin",
      ) ?? false;
    if (!isOrganizer || !profileResult.rows[0]) return null;
    return profileResult.rows[0]["profile_id"] as string;
  } catch {
    return null;
  }
}

export const getOrganizerEventsFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const userId = await getOrganizerUserId();
    if (!userId) return [] as OrganizerEvent[];

    return getOrganizerEvents(userId);
  });

export const getOrganizerStatsFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const userId = await getOrganizerUserId();
    if (!userId) return { totalEvents: 0, publishedEvents: 0, totalTickets: 0, totalRevenue: 0 };

    return getOrganizerStats(userId);
  });

export const createEventFn = createServerFn({ method: "POST" })
  .validator((data: Record<string, unknown>) => data)
  .handler(async ({ data }) => {
    const userId = await getOrganizerUserId();
    if (!userId) throw new Error("Organizer access required");

    const rawEndsAt = data["ends_at"];
    const endsAt = typeof rawEndsAt === "string" && rawEndsAt.trim() !== "" ? rawEndsAt : null;

    return createEvent(userId, {
      name: String(data["name"] ?? ""),
      description: String(data["description"] ?? ""),
      category: String(data["category"] ?? ""),
      starts_at: String(data["starts_at"] ?? ""),
      ends_at: endsAt,
      venue: String(data["venue"] ?? ""),
      address: String(data["address"] ?? ""),
      city: String(data["city"] ?? "Lagos"),
    });
  });

export const updateEventFn = createServerFn({ method: "POST" })
  .validator((data: Record<string, unknown>) => data)
  .handler(async ({ data }) => {
    const userId = await getOrganizerUserId();
    if (!userId) throw new Error("Organizer access required");

    const { id, ...updates } = data;

    return updateEvent(userId, id as string, updates);
  });

export const deleteEventFn = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const userId = await getOrganizerUserId();
    if (!userId) throw new Error("Organizer access required");

    // Check ownership - verify the event belongs to this organizer
    if (db) {
      const event = await db.execute(sql`
        SELECT organizer_id FROM events WHERE id = ${data.id}::uuid
      `);
      if (!event.rows[0]) {
        throw new Error("Event not found");
      }
      const organizer = await db.execute(sql`
        SELECT user_id FROM organizers WHERE id = ${event.rows[0]["organizer_id"] as string}::uuid
      `);
      const organizerUserId = organizer.rows[0] ? organizer.rows[0]["user_id"] : undefined;
      if (!organizer.rows[0] || organizerUserId !== userId) {
        throw new Error("Not organizer of this event");
      }
    }

    return deleteEvent(userId, data.id);
  });

function OrganizerDashboard() {
  const queryClient = useQueryClient();
  const { data: events, isLoading: eventsLoading } = useQuery({
    queryKey: ["organizer-events"],
    queryFn: () => getOrganizerEventsFn(),
  });

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["organizer-stats"],
    queryFn: () => getOrganizerStatsFn(),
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
        await updateEventFn({ data: { id: editingEvent.id, ...formData } });
        toast.success("Event updated!");
      } else {
        await createEventFn({ data: formData });
        toast.success("Event created! Add ticket types next.");
      }
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["organizer-events"] }),
        queryClient.invalidateQueries({ queryKey: ["organizer-stats"] }),
      ]);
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
      await deleteEventFn({ data: { id } });
      toast.success("Event deleted");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["organizer-events"] }),
        queryClient.invalidateQueries({ queryKey: ["organizer-stats"] }),
      ]);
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

  // Skeleton loader for stats
  function StatsSkeleton() {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-4 bg-muted rounded w-1/2 mb-2" />
                  <div className="h-8 bg-muted rounded w-3/4" />
                </div>
                <div className="h-10 w-10 bg-muted rounded" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // Skeleton loader for events list
  function EventsSkeleton() {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-muted rounded-lg flex-shrink-0" />
                  <div className="space-y-2">
                    <div className="h-5 bg-muted rounded w-48" />
                    <div className="h-4 bg-muted rounded w-32" />
                    <div className="h-4 bg-muted rounded w-40" />
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="h-4 bg-muted rounded w-24" />
                  <div className="h-4 bg-muted rounded w-28" />
                  <div className="flex items-center gap-2">
                    <div className="h-8 bg-muted rounded w-20" />
                    <div className="h-8 bg-muted rounded w-16" />
                    <div className="h-8 bg-muted rounded w-16" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (statsLoading || eventsLoading) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="space-y-8"
        >
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold">Organizer Dashboard</h1>
            <p className="text-muted-foreground mt-1">Manage your events and track performance</p>
          </div>
          <StatsSkeleton />
          <div className="h-64 bg-muted rounded" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="min-w-0">
            <h1 className="font-display text-2xl md:text-3xl font-bold truncate">Organizer Dashboard</h1>
            <p className="text-muted-foreground mt-1 truncate">Manage your events and track performance</p>
          </div>
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 w-full sm:w-auto">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Create Event</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[90vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingEvent ? "Edit Event" : "Create New Event"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:p-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Event Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="e.g., Afrobeats Festival Lagos"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    className="min-h-[100px] sm:min-h-[120px]"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    placeholder="Describe your event..."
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    placeholder="e.g., Eko Convention Center"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="e.g., Plot 1415, Adetokunbo Ademola St, Victoria Island"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Lagos"
                    />
                  </div>
                </div>
                <DialogFooter className="flex-col sm:flex-row gap-3 w-full">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full sm:w-auto"
                    onClick={() => {
                      setCreateDialogOpen(false);
                      setEditingEvent(null);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={eventsLoading} className="w-full sm:w-auto">
                    {editingEvent ? "Update Event" : "Create Event"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Grid - Responsive: 1 col mobile, 2 col tablet, 4 col desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8"
        >
          <Card className="transition-shadow hover:shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground truncate">Total Events</p>
                  <p className="text-2xl md:text-3xl font-bold truncate">{stats?.totalEvents ?? 0}</p>
                </div>
                <FileText className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground/50 flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
          <Card className="transition-shadow hover:shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground truncate">Published</p>
                  <p className="text-2xl md:text-3xl font-bold truncate">{stats?.publishedEvents ?? 0}</p>
                </div>
                <Eye className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground/50 flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
          <Card className="transition-shadow hover:shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground truncate">Tickets Sold</p>
                  <p className="text-2xl md:text-3xl font-bold truncate">{stats?.totalTickets ?? 0}</p>
                </div>
                <Ticket className="h-8 w-8 md:h-10 md:w-10 text-primary/50 flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
          <Card className="transition-shadow hover:shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground truncate">Revenue</p>
                  <p className="text-2xl md:text-3xl font-bold truncate">₦{(stats?.totalRevenue ?? 0).toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 md:h-10 md:w-10 text-primary/50 flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs with improved mobile UX */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Tabs defaultValue="events" onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3" aria-label="Dashboard sections">
              <TabsTrigger value="events" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                My Events
              </TabsTrigger>
              <TabsTrigger value="tickets" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Tickets
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Analytics
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent value="events" className="mt-6">
                {events && events.length > 0 ? (
                  <div className="space-y-3">
                    {events.map((event, index) => (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, delay: index * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
                      >
                        <EventCard
                          event={event}
                          config={statusConfig[event.status] ?? { variant: "outline", label: event.status }}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                        />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    icon={FileText}
                    title="No events yet"
                    description="Create your first event to start selling tickets"
                    actionLabel="Create Event"
                    onAction={() => setCreateDialogOpen(true)}
                  />
                )}
              </TabsContent>

              <TabsContent value="tickets" className="mt-6">
                <EmptyState
                  icon={Ticket}
                  title="Ticket Management"
                  description="Select an event from the Events tab to manage its ticket types"
                />
              </TabsContent>

              <TabsContent value="analytics" className="mt-6">
                <EmptyState
                  icon={TrendingUp}
                  title="Analytics"
                  description="Detailed analytics coming soon"
                />
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </motion.div>
      </motion.div>

      <Toaster position="bottom-right" />
    </div>
  );
}

// Event Card Component
function EventCard({
  event,
  config,
  onEdit,
  onDelete,
}: {
  event: OrganizerEvent;
  config: { variant: "default" | "secondary" | "destructive" | "outline"; label: string };
  onEdit: (event: OrganizerEvent) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <Card className="transition-shadow hover:shadow-lg">
      <CardContent className="pt-4 pb-4 pr-4 pl-4 sm:pt-6 sm:pb-6 sm:pr-6 sm:pl-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
              {event.banner_url ? (
                <img
                  src={event.banner_url}
                  alt={event.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <FileText className="h-7 w-7 sm:h-8 sm:w-8 text-muted-foreground" />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold truncate sm:truncate sm:max-w-[280px]">{event.name}</h3>
                <Badge variant={config.variant} className="whitespace-nowrap shrink-0">
                  {config.label}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground truncate">
                {format(new Date(event.starts_at), "EEE, MMM d, yyyy h:mm a")}
              </p>
              <p className="text-sm text-muted-foreground truncate">
                {event.venue}, {event.city}
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground w-full sm:w-auto">
            <div className="flex items-center gap-1.5 flex-wrap">
              <Ticket className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{event._count.tickets} tickets</span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <DollarSign className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">₦{event.revenue.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap sm:justify-end w-full sm:w-auto">
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 whitespace-nowrap"
                onClick={() => onEdit(event)}
              >
                <Edit className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Edit</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 whitespace-nowrap text-destructive"
                onClick={() => onDelete(event.id)}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Delete</span>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Empty State Component
function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="text-center py-12 sm:py-16">
      <Icon className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground/50 mx-auto mb-4" />
      <h3 className="text-lg sm:text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-xs mx-auto">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} className="gap-2">
          <Plus className="h-4 w-4" />
          {actionLabel}
        </Button>
      )}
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
});