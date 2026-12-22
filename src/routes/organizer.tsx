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
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { createServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import {
  getOrganizerEvents,
  getOrganizerStats,
  createEvent,
  updateEvent,
  deleteEvent,
  getTicketTypesForEvent,
  createTicketType,
  updateTicketType,
  deleteTicketType,
} from "@/lib/neon-queries";
import { geocodeEventLocation } from "@/lib/geocoding";
import { motion, AnimatePresence } from "framer-motion";
import { getRequest } from "@tanstack/react-start/server";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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

interface TicketType {
  id: string;
  name: string;
  price_ngn: number;
  total_quantity: number;
  max_per_customer: number;
  sales_start_at: string | null;
  sales_end_at: string | null;
  reserved_quantity: number;
  sold_quantity: number;
}

const ticketTypeDateSchema = z.string().refine((value) => !Number.isNaN(Date.parse(value)));

const ticketTypeFieldsSchema = z.object({
  name: z.string().trim().min(1).max(100),
  price_ngn: z.number().int().min(0),
  total_quantity: z.number().int().min(1),
  max_per_customer: z.number().int().min(1).max(100),
  sales_start_at: ticketTypeDateSchema.nullable(),
  sales_end_at: ticketTypeDateSchema.nullable(),
});

const ticketTypeCreateSchema = ticketTypeFieldsSchema
  .extend({ eventId: z.string().uuid() })
  .refine(
    ({ sales_start_at, sales_end_at }) =>
      !sales_start_at || !sales_end_at || Date.parse(sales_start_at) <= Date.parse(sales_end_at),
    "Sales start must be before sales end",
  );

const ticketTypeUpdateSchema = ticketTypeFieldsSchema
  .partial()
  .extend({ ticketTypeId: z.string().uuid() })
  .refine(
    ({ sales_start_at, sales_end_at }) =>
      !sales_start_at || !sales_end_at || Date.parse(sales_start_at) <= Date.parse(sales_end_at),
    "Sales start must be before sales end",
  );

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
    // Get profile ID from Better Auth user ID
    const mappedResult = await db.execute(sql`
      SELECT profile_id FROM user_profile_map WHERE user_id = ${session.user.id}
    `);
    let profileId: string | null = null;
    if (mappedResult.rows[0]) {
      profileId = mappedResult.rows[0]["profile_id"] as string;
    } else if (UUID_REGEX.test(session.user.id)) {
      // Check if user ID is already a UUID (profile ID)
      const profileResult = await db.execute(sql`
        SELECT id FROM profiles WHERE id = ${session.user.id}::uuid
      `);
      if (profileResult.rows[0]) {
        profileId = profileResult.rows[0]["id"] as string;
      }
    }

    if (!profileId) return null;

    // Check if user has organizer or admin role
    const rolesResult = await db.execute(sql`
      SELECT role FROM user_roles WHERE user_id = ${profileId}::uuid
    `);
    const isOrganizer =
      rolesResult.rows?.some(
        (r: Record<string, unknown>) => r["role"] === "organizer" || r["role"] === "admin",
      ) ?? false;
    if (!isOrganizer) return null;

    return profileId;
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
    // Try to get organizer user ID, auto-create if needed (for customers becoming organizers)
    let userId = await getOrganizerUserId();
    if (!userId) {
      // Auto-create organizer profile for customer using the same logic as createEvent
      if (!db) throw new Error("Database not configured");

      // Resolve Better Auth user ID to profile ID via user_profile_map
      const request = getRequest();
      const auth = await getAuth(request);
      const session = await auth.api.getSession({
        headers: request.headers,
      });
      if (!session?.user) throw new Error("Session user not found");
      const betterAuthUserId = session.user.id;
      const profileMapped = await db.execute(sql`
        SELECT profile_id FROM user_profile_map WHERE user_id = ${betterAuthUserId}
      `);

      let profileId: string;
      if (profileMapped.rows[0]) {
        profileId = profileMapped.rows[0]["profile_id"] as string;
      } else {
        // Create profile and user_profile_map if not exists
        const newProfile = await db.execute(sql`
          INSERT INTO profiles (id, full_name, updated_at)
          VALUES (gen_random_uuid(), '', NOW())
          RETURNING id
        `);
        profileId = newProfile.rows[0]["id"] as string;
        // userId is guaranteed to be defined here because we only reach this point
        // when !userId was true and we auto-created the organizer profile
        const safeUserId = profileId;
        await db.execute(sql`
          INSERT INTO user_profile_map (user_id, profile_id, created_at)
          VALUES (${safeUserId}, ${profileId}::uuid, NOW())
          ON CONFLICT (user_id) DO NOTHING
        `);
      }

      // Create organizer record with pending verification
      const organizerCreateResult = await db.execute(sql`
        INSERT INTO organizers (user_id, business_name, contact_email, phone, verification_status)
        VALUES (${profileId}::uuid, '', '', '', 'pending')
        RETURNING id
      `);
      if (!organizerCreateResult.rows[0]) {
        throw new Error("Failed to create organizer");
      }
      userId = organizerCreateResult.rows[0]["id"] as string;

      // Assign organizer role
      await db.execute(sql`
        INSERT INTO user_roles (user_id, role)
        VALUES (${profileId}::uuid, 'organizer')
        ON CONFLICT (user_id, role) DO NOTHING
      `);
    }

    const rawEndsAt = data["ends_at"];
    const endsAt = typeof rawEndsAt === "string" && rawEndsAt.trim() !== "" ? rawEndsAt : null;

    const venue = String(data["venue"] ?? "");
    const address = String(data["address"] ?? "");
    const city = String(data["city"] ?? "Lagos");

    const { latitude, longitude } = await geocodeEventLocation(venue, address, city);

    return createEvent(userId, {
      name: String(data["name"] ?? ""),
      description: String(data["description"] ?? ""),
      category: String(data["category"] ?? ""),
      starts_at: String(data["starts_at"] ?? ""),
      ends_at: endsAt,
      venue,
      address,
      city,
      latitude,
      longitude,
    });
  });

export const updateEventFn = createServerFn({ method: "POST" })
  .validator((data: Record<string, unknown>) => data)
  .handler(async ({ data }) => {
    const userId = await getOrganizerUserId();
    if (!userId) throw new Error("Organizer access required");

    const { id, ...updates } = data;

    // If venue, address, or city changed, geocode the new location
    if (
      typeof updates["venue"] === "string" ||
      typeof updates["address"] === "string" ||
      typeof updates["city"] === "string"
    ) {
      // Get current event data to fill in missing fields
      if (db) {
        const currentEvent = await db.execute(sql`
          SELECT venue, address, city FROM events WHERE id = ${id}::uuid
        `);
        if (currentEvent.rows[0]) {
          const current = currentEvent.rows[0] as { venue: string; address: string; city: string };
          const venue = (updates["venue"] as string) ?? current.venue;
          const address = (updates["address"] as string) ?? current.address;
          const city = (updates["city"] as string) ?? current.city;
          const { latitude, longitude } = await geocodeEventLocation(venue, address, city);
          updates["latitude"] = latitude;
          updates["longitude"] = longitude;
        }
      }
    }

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

export const getTicketTypesFn = createServerFn({ method: "POST" })
  .validator((data: { eventId: string }) => z.object({ eventId: z.string().uuid() }).parse(data))
  .handler(async ({ data }) => {
    const userId = await getOrganizerUserId();
    if (!userId) throw new Error("Organizer access required");

    return getTicketTypesForEvent(data.eventId, userId);
  });

export const createTicketTypeFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      eventId: string;
      name: string;
      price_ngn: number;
      total_quantity: number;
      max_per_customer: number;
      sales_start_at: string | null;
      sales_end_at: string | null;
    }) => ticketTypeCreateSchema.parse(data),
  )
  .handler(async ({ data }) => {
    const userId = await getOrganizerUserId();
    if (!userId) throw new Error("Organizer access required");

    return createTicketType(userId, data.eventId, {
      name: data.name,
      price_ngn: data.price_ngn,
      total_quantity: data.total_quantity,
      max_per_customer: data.max_per_customer,
      sales_start_at: data.sales_start_at,
      sales_end_at: data.sales_end_at,
    });
  });

export const updateTicketTypeFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      ticketTypeId: string;
      name?: string;
      price_ngn?: number;
      total_quantity?: number;
      max_per_customer?: number;
      sales_start_at?: string | null;
      sales_end_at?: string | null;
    }) => ticketTypeUpdateSchema.parse(data),
  )
  .handler(async ({ data }) => {
    const userId = await getOrganizerUserId();
    if (!userId) throw new Error("Organizer access required");

    const {
      ticketTypeId,
      name,
      price_ngn,
      total_quantity,
      max_per_customer,
      sales_start_at,
      sales_end_at,
    } = data;
    const updates = {
      ...(name !== undefined && { name }),
      ...(price_ngn !== undefined && { price_ngn }),
      ...(total_quantity !== undefined && { total_quantity }),
      ...(max_per_customer !== undefined && { max_per_customer }),
      ...(sales_start_at !== undefined && { sales_start_at }),
      ...(sales_end_at !== undefined && { sales_end_at }),
    };
    return updateTicketType(userId, ticketTypeId, updates);
  });

export const deleteTicketTypeFn = createServerFn({ method: "POST" })
  .validator((data: { ticketTypeId: string }) =>
    z.object({ ticketTypeId: z.string().uuid() }).parse(data),
  )
  .handler(async ({ data }) => {
    const userId = await getOrganizerUserId();
    if (!userId) throw new Error("Organizer access required");

    return deleteTicketType(userId, data.ticketTypeId);
  });

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  currency?: boolean;
  accent?: "primary" | "success" | "amber";
}

function StatCard({ label, value, icon, currency = false, accent = "primary" }: StatCardProps) {
  const accentColors = {
    primary: "bg-primary/10 text-primary",
    success: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  };

  return (
    <Card className="transition-all duration-300 hover:shadow-xl border-border/80 bg-white group">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground truncate">{label}</p>
            <p className="text-2xl md:text-3xl font-bold truncate font-display">
              {currency ? `₦${value.toLocaleString()}` : value.toLocaleString()}
            </p>
          </div>
          <div className={`flex-shrink-0 p-3 rounded-xl ${accentColors[accent]}`}>{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}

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
    banner_url: "",
  });

  const [selectedTicketEventId, setSelectedTicketEventId] = useState<string | null>(null);
  const [uploadingBanner, setUploadingBanner] = useState(false);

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

  const handleOrganizerBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingBanner(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setFormData((prev) => ({ ...prev, banner_url: data.url }));
      toast.success("Poster uploaded successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to upload poster");
    } finally {
      setUploadingBanner(false);
      e.target.value = "";
    }
  };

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
        banner_url: "",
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
      banner_url: event.banner_url ?? "",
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
      <div className="dc-container py-8 md:py-12">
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
    <div className="dc-container py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="min-w-0">
            <h1 className="font-display text-2xl md:text-3xl font-bold truncate">
              Organizer Dashboard
            </h1>
            <p className="text-muted-foreground mt-1 truncate">
              Manage your events and track performance
            </p>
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
                <div className="space-y-2">
                  <Label htmlFor="organizer-banner">Event Poster</Label>
                  <div
                    className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer"
                    onClick={() => document.getElementById("organizer-banner")?.click()}
                  >
                    <Input
                      id="organizer-banner"
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      className="hidden"
                      onChange={(e) => handleOrganizerBannerUpload(e)}
                      disabled={uploadingBanner}
                    />
                    {uploadingBanner && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Uploading...
                      </div>
                    )}
                    {!uploadingBanner && !formData.banner_url && (
                      <>
                        <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload poster (max 5MB)
                        </p>
                        <p className="text-xs text-muted-foreground">JPEG, PNG, WebP, GIF</p>
                      </>
                    )}
                    {formData.banner_url && (
                      <div className="relative max-w-xs mt-2">
                        <img
                          src={formData.banner_url}
                          alt="Preview"
                          className="w-full h-auto rounded-lg border border-border"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFormData({ ...formData, banner_url: "" });
                          }}
                          className="absolute top-2 right-2 p-1 bg-destructive/90 text-destructive-foreground rounded-full hover:bg-destructive transition-colors"
                          aria-label="Remove poster"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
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
          <StatCard
            label="Total Events"
            value={stats?.totalEvents ?? 0}
            icon={
              <FileText className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground/50 flex-shrink-0" />
            }
            accent="primary"
          />
          <StatCard
            label="Published"
            value={stats?.publishedEvents ?? 0}
            icon={
              <Eye className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground/50 flex-shrink-0" />
            }
            accent="success"
          />
          <StatCard
            label="Tickets Sold"
            value={stats?.totalTickets ?? 0}
            icon={<Ticket className="h-8 w-8 md:h-10 md:w-10 text-primary/50 flex-shrink-0" />}
            accent="primary"
          />
          <StatCard
            label="Revenue"
            value={stats?.totalRevenue ?? 0}
            icon={<DollarSign className="h-8 w-8 md:h-10 md:w-10 text-primary/50 flex-shrink-0" />}
            currency
            accent="amber"
          />
        </motion.div>

        {/* Tabs with improved mobile UX */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Tabs defaultValue="events" onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3" aria-label="Dashboard sections">
              <TabsTrigger
                value="events"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                My Events
              </TabsTrigger>
              <TabsTrigger
                value="tickets"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Tickets
              </TabsTrigger>
              <TabsTrigger
                value="analytics"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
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
                        transition={{
                          duration: 0.3,
                          delay: index * 0.05,
                          ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                      >
                        <EventCard
                          event={event}
                          config={
                            statusConfig[event.status] ?? {
                              variant: "outline",
                              label: event.status,
                            }
                          }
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
                {selectedTicketEventId ? (
                  <TicketManagement
                    eventId={selectedTicketEventId}
                    eventName={events?.find((e) => e.id === selectedTicketEventId)?.name || ""}
                    eventStatus={
                      events?.find((e) => e.id === selectedTicketEventId)?.status ?? "draft"
                    }
                    onClose={() => setSelectedTicketEventId(null)}
                  />
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Ticket Management</h3>
                    </div>
                    <Card>
                      <CardContent className="pt-6">
                        {events && events.length > 0 ? (
                          <div className="space-y-3">
                            {events.map((event) => (
                              <button
                                key={event.id}
                                type="button"
                                className="w-full text-left p-4 border rounded-lg hover:bg-secondary/50 transition-colors flex items-center justify-between gap-4"
                                onClick={() => setSelectedTicketEventId(event.id)}
                              >
                                <div className="min-w-0">
                                  <p className="font-medium truncate">{event.name}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {format(new Date(event.starts_at), "EEE, MMM d, yyyy")} •{" "}
                                    {event.venue}, {event.city}
                                  </p>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground shrink-0">
                                  <span className="whitespace-nowrap">
                                    {event._count.tickets} tickets sold
                                  </span>
                                  <span className="whitespace-nowrap">
                                    ₦{event.revenue.toLocaleString()} revenue
                                  </span>
                                  <span className="text-primary font-medium">Manage tickets →</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <EmptyState
                            icon={FileText}
                            title="No events yet"
                            description="Create your first event to start managing tickets"
                            actionLabel="Create Event"
                            onAction={() => setCreateDialogOpen(true)}
                          />
                        )}
                      </CardContent>
                    </Card>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="analytics" className="mt-6">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {[
                      {
                        label: "Total Events",
                        value: stats?.totalEvents ?? 0,
                        icon: FileText,
                        color: "text-primary",
                      },
                      {
                        label: "Published",
                        value: stats?.publishedEvents ?? 0,
                        icon: Eye,
                        color: "text-green-600",
                      },
                      {
                        label: "Tickets Sold",
                        value: stats?.totalTickets ?? 0,
                        icon: Ticket,
                        color: "text-amber-600",
                      },
                      {
                        label: "Revenue",
                        value: `₦${(stats?.totalRevenue ?? 0).toLocaleString()}`,
                        icon: DollarSign,
                        color: "text-primary",
                      },
                    ].map((stat) => (
                      <Card key={stat.label} className="transition-shadow hover:shadow-lg">
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between">
                            <div className="min-w-0">
                              <p className="text-sm text-muted-foreground truncate">{stat.label}</p>
                              <p className="text-2xl md:text-3xl font-bold truncate {stat.color}">
                                {stat.value}
                              </p>
                            </div>
                            <stat.icon className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground/50 flex-shrink-0" />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Button variant="outline" asChild>
                          <Link to="/organizer">Manage Tickets</Link>
                        </Button>
                        <Button variant="outline" asChild>
                          <Link to="/discover">Browse Events</Link>
                        </Button>
                        <Button variant="outline" asChild>
                          <Link to="/account">View Account</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Analytics</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="text-center py-8">
                        <TrendingUp className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                        <p className="font-medium mb-2">Detailed analytics coming soon</p>
                        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                          Track ticket sales over time, revenue trends, attendee demographics, and
                          more.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </motion.div>
      </motion.div>

      <Toaster position="bottom-right" />
    </div>
  );
}

function TicketManagement({
  eventId,
  eventName,
  eventStatus,
  onClose,
}: {
  eventId: string;
  eventName: string;
  eventStatus: string;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTicketType, setEditingTicketType] = useState<TicketType | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    price_ngn: 0,
    total_quantity: 1,
    max_per_customer: 5,
    sales_start_at: "",
    sales_end_at: "",
  });
  const {
    data: ticketTypes,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["ticket-types", eventId],
    queryFn: () => getTicketTypesFn({ data: { eventId } }),
    select: (data) => data as TicketType[],
  });
  const canEdit = ["draft", "pending", "cancelled"].includes(eventStatus);

  const resetForm = () => {
    setDialogOpen(false);
    setEditingTicketType(null);
    setFormData({
      name: "",
      price_ngn: 0,
      total_quantity: 1,
      max_per_customer: 5,
      sales_start_at: "",
      sales_end_at: "",
    });
  };

  const openNewTicketType = () => {
    setEditingTicketType(null);
    setFormData({
      name: "",
      price_ngn: 0,
      total_quantity: 1,
      max_per_customer: 5,
      sales_start_at: "",
      sales_end_at: "",
    });
    setDialogOpen(true);
  };

  const handleEdit = (ticketType: TicketType) => {
    setEditingTicketType(ticketType);
    setFormData({
      name: ticketType.name,
      price_ngn: ticketType.price_ngn,
      total_quantity: ticketType.total_quantity,
      max_per_customer: ticketType.max_per_customer,
      sales_start_at: ticketType.sales_start_at
        ? new Date(ticketType.sales_start_at).toISOString().slice(0, 16)
        : "",
      sales_end_at: ticketType.sales_end_at
        ? new Date(ticketType.sales_end_at).toISOString().slice(0, 16)
        : "",
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const salesStartAt = formData.sales_start_at
      ? new Date(formData.sales_start_at).toISOString()
      : null;
    const salesEndAt = formData.sales_end_at ? new Date(formData.sales_end_at).toISOString() : null;

    try {
      if (editingTicketType) {
        await updateTicketTypeFn({
          data: {
            ticketTypeId: editingTicketType.id,
            ...formData,
            sales_start_at: salesStartAt,
            sales_end_at: salesEndAt,
          },
        });
        toast.success("Ticket type updated");
      } else {
        await createTicketTypeFn({
          data: {
            eventId,
            ...formData,
            sales_start_at: salesStartAt,
            sales_end_at: salesEndAt,
          },
        });
        toast.success("Ticket type created");
      }
      await queryClient.invalidateQueries({ queryKey: ["ticket-types", eventId] });
      resetForm();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to save ticket type");
    }
  };

  const handleDelete = async (ticketTypeId: string) => {
    if (!confirm("Delete this ticket type? Ticket types with existing sales cannot be deleted."))
      return;
    try {
      await deleteTicketTypeFn({ data: { ticketTypeId } });
      await queryClient.invalidateQueries({ queryKey: ["ticket-types", eventId] });
      toast.success("Ticket type deleted");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete ticket type");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Button variant="ghost" size="sm" onClick={onClose} className="mb-2 px-0">
            Back to events
          </Button>
          <h3 className="text-lg font-semibold">Ticket types for {eventName}</h3>
          {!canEdit && (
            <p className="mt-1 text-sm text-muted-foreground">
              Ticket types cannot be changed while this event is {eventStatus}.
            </p>
          )}
        </div>
        <Dialog
          open={dialogOpen}
          onOpenChange={(open) => {
            if (open) setDialogOpen(true);
            else resetForm();
          }}
        >
          <Button onClick={openNewTicketType} disabled={!canEdit}>
            <Plus className="mr-2 h-4 w-4" />
            Add ticket type
          </Button>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingTicketType ? "Edit ticket type" : "Add ticket type"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ticket-name">Name</Label>
                <Input
                  id="ticket-name"
                  value={formData.name}
                  onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                  maxLength={100}
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ticket-price">Price (NGN)</Label>
                  <Input
                    id="ticket-price"
                    type="number"
                    min="0"
                    step="1"
                    value={formData.price_ngn}
                    onChange={(event) =>
                      setFormData({ ...formData, price_ngn: Number(event.target.value) })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ticket-quantity">Total quantity</Label>
                  <Input
                    id="ticket-quantity"
                    type="number"
                    min="1"
                    step="1"
                    value={formData.total_quantity}
                    onChange={(event) =>
                      setFormData({ ...formData, total_quantity: Number(event.target.value) })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ticket-max-per-customer">Max per customer</Label>
                  <Input
                    id="ticket-max-per-customer"
                    type="number"
                    min="1"
                    step="1"
                    value={formData.max_per_customer}
                    onChange={(event) =>
                      setFormData({ ...formData, max_per_customer: Number(event.target.value) })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ticket-sales-start">Sales start</Label>
                  <Input
                    id="ticket-sales-start"
                    type="datetime-local"
                    value={formData.sales_start_at}
                    onChange={(event) =>
                      setFormData({ ...formData, sales_start_at: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="ticket-sales-end">Sales end</Label>
                  <Input
                    id="ticket-sales-end"
                    type="datetime-local"
                    value={formData.sales_end_at}
                    onChange={(event) =>
                      setFormData({ ...formData, sales_end_at: event.target.value })
                    }
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingTicketType ? "Save changes" : "Create ticket type"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="shadow-sm border-border/80">
        <CardContent className="pt-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-10" role="status">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="ml-2">Loading ticket types...</span>
            </div>
          ) : isError ? (
            <p className="py-8 text-center text-destructive">Could not load ticket types.</p>
          ) : ticketTypes?.length ? (
            <div className="space-y-3">
              {ticketTypes.map((ticketType) => (
                <div
                  key={ticketType.id}
                  className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Ticket className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{ticketType.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ₦{ticketType.price_ngn.toLocaleString()} · {ticketType.sold_quantity} sold ·{" "}
                        {ticketType.reserved_quantity} reserved · {ticketType.total_quantity} total
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(ticketType)}
                      disabled={!canEdit}
                    >
                      <Edit className="mr-1.5 h-3.5 w-3.5" />
                      Edit
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(ticketType.id)}
                      disabled={!canEdit || ticketType.sold_quantity > 0}
                    >
                      <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center">
              <div className="mb-4 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center">
                  <Ticket className="h-6 w-6 text-muted-foreground/50" />
                </div>
              </div>
              <p className="font-medium">No ticket types yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Add a ticket type to make this event available for booking.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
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
    <Card className="transition-all duration-300 hover:shadow-xl border-border/80 bg-white group">
      <CardContent className="pt-4 pb-4 pr-4 pl-4 sm:pt-6 sm:pb-6 sm:pr-6 sm:pl-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-muted rounded-xl overflow-hidden flex-shrink-0 group-hover:scale-[1.02] transition-transform duration-300">
              {event.banner_url ? (
                <img
                  src={event.banner_url}
                  alt={event.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={(error) => {
                    error.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                  <FileText className="h-7 w-7 sm:h-8 sm:w-8 text-muted-foreground/50" />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg sm:text-xl font-bold truncate sm:truncate sm:max-w-[320px] text-foreground">
                  {event.name}
                </h3>
                <Badge
                  variant={config.variant}
                  className="whitespace-nowrap shrink-0 text-[10px] font-semibold uppercase tracking-[0.1em] px-2 py-0.5"
                >
                  {config.label}
                </Badge>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground truncate">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
                <span>{format(new Date(event.starts_at), "EEE, MMM d, yyyy h:mm a")}</span>
              </p>
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground truncate">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
                <span>
                  {event.venue}, {event.city}
                </span>
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground w-full sm:w-auto">
            <div className="flex items-center gap-1.5 flex-wrap px-3 py-1.5 bg-muted/50 rounded-lg">
              <Ticket className="h-3.5 w-3.5 flex-shrink-0 text-primary" aria-hidden="true" />
              <span className="whitespace-nowrap font-medium text-foreground">
                {event._count.tickets} tickets
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap px-3 py-1.5 bg-muted/50 rounded-lg">
              <DollarSign className="h-3.5 w-3.5 flex-shrink-0 text-primary" aria-hidden="true" />
              <span className="whitespace-nowrap font-medium text-foreground">
                ₦{event.revenue.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-2 flex-wrap sm:justify-end w-full sm:w-auto">
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 whitespace-nowrap hover:bg-primary/10 hover:text-primary transition-colors"
                onClick={() => onEdit(event)}
              >
                <Edit className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Edit</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 whitespace-nowrap text-destructive hover:bg-destructive/10 transition-colors"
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
