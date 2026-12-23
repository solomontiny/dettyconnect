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
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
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
import { format } from "date-fns";
import { createServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  getAdminStatsFn,
  getAdminUsersFn,
  getAdminEventsFn,
  getAdminOrdersFn,
  getAdminTicketsFn,
  getAdminTicketStatsFn,
  getOwnerFinancialDashboardFn,
  updateUserRoleFn,
  updateEventStatusFn,
  createAdminEventFn,
  updateAdminEventFn,
  getAdminOrganizersFn,
} from "../admin.server";
import {
  Loader2,
  Users,
  Ticket,
  DollarSign,
  Shield,
  Settings,
  Search,
  Filter,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  Database,
  CreditCard,
  UserCheck,
  TicketCheck,
  Plus,
  Calendar,
  MapPin,
  Image,
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  created_at: string;
  roles: string[];
  organizers: { verification_status: string } | null;
}

interface AdminEvent {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  status: string;
  starts_at: string;
  ends_at: string;
  city: string;
  organizer_id: string;
  created_at: string;
  organizers: { business_name: string; user_id: string } | null;
  profiles: { full_name: string; email: string } | null;
  venue: string;
  address: string;
  banner_url: string | null;
  latitude: string | null;
  longitude: string | null;
}

interface AdminOrder {
  id: string;
  amount_ngn: number;
  payment_status: string;
  transaction_reference: string;
  created_at: string;
  events: { name: string } | null;
  profiles: { full_name: string; email: string } | null;
}

interface AdminTicket {
  id: string;
  ticket_number: string;
  status: string;
  created_at: string;
  checked_in_at: string | null;
  event_id: string;
  ticket_type_id: string;
  user_id: string;
  order_id: string;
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
  } | null;
  ticket_types: {
    id: string;
    name: string;
    price_ngn: number;
  } | null;
  profiles: {
    full_name: string;
    email: string;
  } | null;
  orders: {
    transaction_reference: string;
    amount_ngn: number;
    payment_status: string;
  } | null;
}

interface AdminTicketStats {
  totalTickets: number;
  validTickets: number;
  usedTickets: number;
  cancelledTickets: number;
  pendingPaymentTickets: number;
  checkedInToday: number;
  revenueFromTickets: number;
}

function AdminDashboard() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("overview");
  const [userSearch, setUserSearch] = useState("");
  const [eventSearch, setEventSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("");
  const [eventStatusFilter, setEventStatusFilter] = useState("");
  const [userPage, setUserPage] = useState(1);
  const [eventPage, setEventPage] = useState(1);
  const [orderPage, setOrderPage] = useState(1);
  const [orderStatusFilter, setOrderStatusFilter] = useState("");
  const [ticketSearch, setTicketSearch] = useState("");
  const [ticketStatusFilter, setTicketStatusFilter] = useState("");
  const [ticketEventFilter, setTicketEventFilter] = useState("");
  const [ticketPage, setTicketPage] = useState(1);

  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError,
    error: statsQueryError,
  } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: () => getAdminStatsFn(),
  });
  const adminAccessRequired =
    statsError &&
    statsQueryError instanceof Error &&
    statsQueryError.message.includes("Admin access required");

  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ["admin-users", userSearch, userRoleFilter, userPage],
    queryFn: () =>
      getAdminUsersFn({ data: { q: userSearch, role: userRoleFilter, page: String(userPage) } }),
    select: (data) =>
      data as { users: AdminUser[]; totalCount: number; page: number; totalPages: number },
    enabled: activeTab === "users",
  });

  const { data: eventsData, isLoading: eventsLoading } = useQuery({
    queryKey: ["admin-events", eventSearch, eventStatusFilter, eventPage],
    queryFn: () =>
      getAdminEventsFn({
        data: { q: eventSearch, status: eventStatusFilter, page: String(eventPage) },
      }),
    select: (data) =>
      data as { events: AdminEvent[]; totalCount: number; page: number; totalPages: number },
    enabled: activeTab === "events",
  });

  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: ["admin-orders", orderStatusFilter, orderPage],
    queryFn: () =>
      getAdminOrdersFn({ data: { status: orderStatusFilter, page: String(orderPage) } }),
    select: (data) =>
      data as { orders: AdminOrder[]; totalCount: number; page: number; totalPages: number },
    enabled: activeTab === "orders",
  });

  const {
    data: ticketsData,
    isLoading: ticketsLoading,
    isError: ticketsError,
  } = useQuery({
    queryKey: ["admin-tickets", ticketSearch, ticketStatusFilter, ticketEventFilter, ticketPage],
    queryFn: () =>
      getAdminTicketsFn({
        data: {
          q: ticketSearch,
          status: ticketStatusFilter,
          event_id: ticketEventFilter,
          page: String(ticketPage),
        },
      }),
    select: (data) =>
      data as { tickets: AdminTicket[]; totalCount: number; page: number; totalPages: number },
    enabled: activeTab === "tickets",
  });

  const {
    data: ticketStats,
    isLoading: ticketStatsLoading,
    isError: ticketStatsError,
  } = useQuery({
    queryKey: ["admin-ticket-stats"],
    queryFn: () => getAdminTicketStatsFn(),
    enabled: activeTab === "tickets",
  });

  const { data: ticketEventsData } = useQuery({
    queryKey: ["admin-ticket-events"],
    queryFn: () => getAdminEventsFn({ data: { page: "1", limit: "100" } }),
    select: (data) =>
      data as { events: AdminEvent[]; totalCount: number; page: number; totalPages: number },
    enabled: activeTab === "tickets",
  });

  const {
    data: ownerFinancialDashboard,
    isLoading: ownerFinancialLoading,
    isError: ownerFinancialError,
  } = useQuery({
    queryKey: ["owner-financial-dashboard"],
    queryFn: () => getOwnerFinancialDashboardFn(),
    enabled: activeTab === "financial",
  });

  const [createEventDialogOpen, setCreateEventDialogOpen] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState(false);
  const [editEventId, setEditEventId] = useState<string | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editFormData, setEditFormData] = useState({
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
  const [createEventFormData, setCreateEventFormData] = useState({
    name: "",
    description: "",
    category: "",
    starts_at: "",
    ends_at: "",
    venue: "",
    address: "",
    city: "Lagos",
    banner_url: "",
    organizer_id: "",
  });

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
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

      setCreateEventFormData((prev) => ({ ...prev, banner_url: data.url }));
      toast.success("Poster uploaded successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to upload poster");
    } finally {
      setUploadingBanner(false);
      e.target.value = "";
    }
  };

  const { data: organizersData } = useQuery({
    queryKey: ["admin-organizers"],
    queryFn: () => getAdminOrganizersFn(),
  });

  const statusConfig: Record<
    string,
    { variant: "default" | "secondary" | "destructive" | "outline"; label: string }
  > = {
    draft: { variant: "outline", label: "Draft" },
    pending: { variant: "secondary", label: "Pending" },
    published: { variant: "default", label: "Published" },
    cancelled: { variant: "destructive", label: "Cancelled" },
    rejected: { variant: "destructive", label: "Rejected" },
  };

  const orderStatusConfig: Record<
    string,
    { variant: "default" | "secondary" | "destructive" | "outline"; label: string }
  > = {
    paid: { variant: "default", label: "Paid" },
    pending: { variant: "outline", label: "Pending" },
    failed: { variant: "destructive", label: "Failed" },
    expired: { variant: "secondary", label: "Expired" },
    refunded: { variant: "secondary", label: "Refunded" },
  };

  const userRoles = ["customer", "organizer", "admin", "staff"];
  const eventStatuses = ["draft", "pending", "published", "cancelled", "rejected"];
  const orderStatuses = ["paid", "pending", "failed", "expired", "refunded"];
  const ticketStatuses = ["valid", "used", "cancelled", "pending_payment"];
  const ticketStatusConfig: Record<
    string,
    { variant: "default" | "secondary" | "destructive" | "outline"; label: string }
  > = {
    valid: { variant: "default", label: "Valid" },
    used: { variant: "secondary", label: "Checked in" },
    cancelled: { variant: "destructive", label: "Cancelled" },
    pending_payment: { variant: "outline", label: "Pending payment" },
  };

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

  const handleCreateEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createAdminEventFn({ data: createEventFormData });
      toast.success("Event created! Add ticket types next.");
      await queryClient.invalidateQueries({ queryKey: ["admin-events"] });
      setCreateEventDialogOpen(false);
      setCreateEventFormData({
        name: "",
        description: "",
        category: "",
        starts_at: "",
        ends_at: "",
        venue: "",
        address: "",
        city: "Lagos",
        banner_url: "",
        organizer_id: "",
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to create event");
    }
  };

  const handleEditEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateAdminEventFn({ data: { eventId: editEventId!, updates: editFormData } });
      toast.success("Event updated!");
      await queryClient.invalidateQueries({ queryKey: ["admin-events"] });
      setEditDialogOpen(false);
      setEditEventId(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update event");
    }
  };

  // Skeleton loaders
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

  function TableSkeleton() {
    return (
      <div className="animate-pulse space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div className="h-8 bg-muted rounded w-48" />
          <div className="flex items-center gap-2">
            <div className="h-10 bg-muted rounded w-64" />
            <div className="h-10 bg-muted rounded w-40" />
          </div>
        </div>
        <div className="h-64 bg-muted rounded" />
      </div>
    );
  }

  if (statsError) {
    return (
      <div className="dc-container py-12">
        <Card className="mx-auto max-w-lg">
          <CardHeader>
            <CardTitle>
              {adminAccessRequired ? "Admin access required" : "Dashboard unavailable"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {adminAccessRequired
                ? "Sign in with an administrator account to view platform data."
                : "Platform data could not be loaded. Please try again later."}
            </p>
            {adminAccessRequired && (
              <Button asChild>
                <Link to="/login">Sign in</Link>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (statsLoading) {
    return (
      <div className="dc-container py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="space-y-8"
        >
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Platform administration and moderation</p>
          </div>
          <StatsSkeleton />
          <TableSkeleton />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="dc-container py-8 md:py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Platform administration and moderation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="transition-shadow hover:shadow-lg dc-interactive">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground truncate">Total Users</p>
                <p className="text-2xl md:text-3xl font-bold truncate">{stats?.totalUsers ?? 0}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Users className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="transition-shadow hover:shadow-lg dc-interactive">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground truncate">Total Events</p>
                <p className="text-2xl md:text-3xl font-bold truncate">{stats?.totalEvents ?? 0}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Ticket className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="transition-shadow hover:shadow-lg dc-interactive">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground truncate">Total Orders</p>
                <p className="text-2xl md:text-3xl font-bold truncate">{stats?.totalOrders ?? 0}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                <DollarSign className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="transition-shadow hover:shadow-lg dc-interactive">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground truncate">Total Revenue</p>
                <p className="text-2xl md:text-3xl font-bold truncate">
                  ₦{(stats?.totalRevenue ?? 0).toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="tickets">Tickets</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Button variant="outline" asChild>
                    <Link to="/organizer">Manage Events</Link>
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
          </div>
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <CardTitle>User Management</CardTitle>
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Search users..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="w-64"
                  />
                  <Select
                    value={userRoleFilter || "__all__"}
                    onValueChange={(v) => {
                      setUserRoleFilter(v === "__all__" ? "" : v);
                      setUserPage(1);
                    }}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All roles" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="__all__">All roles</SelectItem>
                      {userRoles.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {usersLoading ? (
                <div className="animate-pulse">
                  <div className="h-64 bg-muted" />
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>User</TableHead>
                          <TableHead>Roles</TableHead>
                          <TableHead>Organizer Status</TableHead>
                          <TableHead>Joined</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {usersData?.users.map((user) => (
                          <TableRow key={user.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{user.full_name || "Unnamed"}</p>
                                <p className="text-sm text-muted-foreground">{user.email}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-1">
                                {user.roles.map((role) => (
                                  <Badge key={role} variant="secondary" className="capitalize">
                                    {role}
                                  </Badge>
                                ))}
                                {user.roles.length === 0 && (
                                  <Badge variant="outline">customer</Badge>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              {user.organizers ? (
                                <Badge
                                  variant={
                                    user.organizers.verification_status === "verified"
                                      ? "default"
                                      : "secondary"
                                  }
                                >
                                  {user.organizers.verification_status}
                                </Badge>
                              ) : (
                                <span className="text-muted-foreground">—</span>
                              )}
                            </TableCell>
                            <TableCell>
                              {format(new Date(user.created_at), "MMM d, yyyy")}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-1">
                                {userRoles.map((role) => (
                                  <Button
                                    key={role}
                                    variant={user.roles.includes(role) ? "default" : "outline"}
                                    size="sm"
                                    onClick={async () => {
                                      try {
                                        await updateUserRoleFn({
                                          data: {
                                            userId: user.id,
                                            role,
                                            action: user.roles.includes(role) ? "remove" : "add",
                                          },
                                        });
                                        toast.success("User role updated");
                                        await queryClient.invalidateQueries({
                                          queryKey: ["admin-users"],
                                        });
                                      } catch (err) {
                                        toast.error(
                                          err instanceof Error
                                            ? err.message
                                            : "Failed to update role",
                                        );
                                      }
                                    }}
                                  >
                                    {role}
                                  </Button>
                                ))}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  {usersData && usersData.totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={userPage === 1}
                        onClick={() => setUserPage((p) => p - 1)}
                      >
                        Previous
                      </Button>
                      <span className="px-4 text-sm text-muted-foreground">
                        Page {userPage} of {usersData.totalPages}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={userPage === usersData.totalPages}
                        onClick={() => setUserPage((p) => p + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <CardTitle>Event Moderation</CardTitle>
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Search events..."
                    value={eventSearch}
                    onChange={(e) => setEventSearch(e.target.value)}
                    className="w-64"
                  />
                  <Select
                    value={eventStatusFilter || "__all__"}
                    onValueChange={(v) => {
                      setEventStatusFilter(v === "__all__" ? "" : v);
                      setEventPage(1);
                    }}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="__all__">All statuses</SelectItem>
                      {eventStatuses.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    className="gap-2"
                    onClick={() => {
                      setCreateEventFormData({
                        name: "",
                        description: "",
                        category: "",
                        starts_at: "",
                        ends_at: "",
                        venue: "",
                        address: "",
                        city: "Lagos",
                        banner_url: "",
                        organizer_id: "",
                      });
                      setCreateEventDialogOpen(true);
                    }}
                  >
                    <Plus className="h-4 w-4" />
                    Create Event
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {eventsLoading ? (
                <div className="animate-pulse">
                  <div className="h-64 bg-muted" />
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Event</TableHead>
                          <TableHead>Organizer</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {eventsData?.events.map((event) => {
                          const config = statusConfig[event.status] ?? {
                            variant: "outline",
                            label: event.status,
                          };
                          return (
                            <>
                              <TableRow key={event.id}>
                                <TableCell>
                                  <div>
                                    <p className="font-medium">{event.name}</p>
                                    <p className="text-sm text-muted-foreground">{event.city}</p>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <p className="font-medium">
                                    {event.organizers?.business_name || "Unknown"}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {event.profiles?.email || ""}
                                  </p>
                                </TableCell>
                                <TableCell>{event.category}</TableCell>
                                <TableCell>
                                  <Badge variant={config.variant}>{config.label}</Badge>
                                </TableCell>
                                <TableCell>
                                  {format(new Date(event.starts_at), "MMM d, yyyy")}
                                </TableCell>
                                <TableCell className="text-right">
                                  <div className="flex items-center justify-end gap-1">
                                    {eventStatuses
                                      .filter((s) => s !== event.status)
                                      .map((status) => (
                                        <Button
                                          key={status}
                                          variant="outline"
                                          size="sm"
                                          onClick={async () => {
                                            try {
                                              await updateEventStatusFn({
                                                data: { eventId: event.id, status },
                                              });
                                              toast.success(`Event marked ${status}`);
                                              await queryClient.invalidateQueries({
                                                queryKey: ["admin-events"],
                                              });
                                            } catch (err) {
                                              toast.error(
                                                err instanceof Error
                                                  ? err.message
                                                  : "Failed to update status",
                                              );
                                            }
                                          }}
                                        >
                                          {status}
                                        </Button>
                                      ))}
                                    {event.status === "draft" && (
                                      <Button
                                        key="edit"
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => {
                                          setEditEventId(event.id);
                                          setEditFormData({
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
                                          setEditDialogOpen(true);
                                        }}
                                      >
                                        Edit
                                      </Button>
                                    )}
                                  </div>
                                </TableCell>
                              </TableRow>
                            </>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                  {eventsData && eventsData.totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={eventPage === 1}
                        onClick={() => setEventPage((p) => p - 1)}
                      >
                        Previous
                      </Button>
                      <span className="px-4 text-sm text-muted-foreground">
                        Page {eventPage} of {eventsData.totalPages}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={eventPage === eventsData.totalPages}
                        onClick={() => setEventPage((p) => p + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <CardTitle>Order Management</CardTitle>
                <div className="flex items-center gap-2">
                  <Select
                    value={orderStatusFilter || "__all__"}
                    onValueChange={(v) => {
                      setOrderStatusFilter(v === "__all__" ? "" : v);
                      setOrderPage(1);
                    }}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="__all__">All statuses</SelectItem>
                      {orderStatuses.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {ordersLoading ? (
                <div className="animate-pulse">
                  <div className="h-64 bg-muted" />
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Order</TableHead>
                          <TableHead>Customer</TableHead>
                          <TableHead>Event</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ordersData?.orders.map((order) => {
                          const config = orderStatusConfig[order.payment_status] ?? {
                            variant: "outline",
                            label: order.payment_status,
                          };
                          return (
                            <TableRow key={order.id}>
                              <TableCell>
                                <p className="font-medium">{order.transaction_reference}</p>
                                <p className="text-sm text-muted-foreground">
                                  {order.id.slice(0, 8)}...
                                </p>
                              </TableCell>
                              <TableCell>
                                <p className="font-medium">
                                  {order.profiles?.full_name || "Unknown"}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {order.profiles?.email || ""}
                                </p>
                              </TableCell>
                              <TableCell>{order.events?.name || "Unknown"}</TableCell>
                              <TableCell className="font-medium">
                                ₦{order.amount_ngn.toLocaleString()}
                              </TableCell>
                              <TableCell>
                                <Badge variant={config.variant}>{config.label}</Badge>
                              </TableCell>
                              <TableCell>
                                {format(new Date(order.created_at), "MMM d, yyyy")}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                  {ordersData && ordersData.totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={orderPage === 1}
                        onClick={() => setOrderPage((p) => p - 1)}
                      >
                        Previous
                      </Button>
                      <span className="px-4 text-sm text-muted-foreground">
                        Page {orderPage} of {ordersData.totalPages}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={orderPage === ordersData.totalPages}
                        onClick={() => setOrderPage((p) => p + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tickets" className="mt-6">
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Total tickets",
                value: ticketStats?.totalTickets,
                icon: Ticket,
                color: "text-primary",
                bg: "bg-primary/10",
              },
              {
                label: "Valid",
                value: ticketStats?.validTickets,
                icon: CheckCircle,
                color: "text-green-600",
                bg: "bg-green-100",
              },
              {
                label: "Checked in",
                value: ticketStats?.usedTickets,
                icon: TicketCheck,
                color: "text-amber-600",
                bg: "bg-amber-100",
              },
              {
                label: "Revenue",
                value: ticketStats?.revenueFromTickets,
                currency: true,
                icon: DollarSign,
                color: "text-primary",
                bg: "bg-primary/10",
              },
            ].map((stat) => (
              <Card key={stat.label} className="transition-shadow hover:shadow-lg dc-interactive">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0">
                      <p className="text-sm text-muted-foreground truncate">{stat.label}</p>
                      <p className={`text-2xl font-bold ${stat.color}`}>
                        {ticketStatsError
                          ? "Unavailable"
                          : ticketStatsLoading
                            ? "..."
                            : stat.currency
                              ? `₦${(stat.value ?? 0).toLocaleString()}`
                              : (stat.value ?? 0).toLocaleString()}
                      </p>
                    </div>
                    <div
                      className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}
                    >
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle>Ticket Management</CardTitle>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    placeholder="Search tickets..."
                    value={ticketSearch}
                    onChange={(event) => {
                      setTicketSearch(event.target.value);
                      setTicketPage(1);
                    }}
                    className="sm:w-64"
                  />
                  <Select
                    value={ticketStatusFilter || "__all__"}
                    onValueChange={(value) => {
                      setTicketStatusFilter(value === "__all__" ? "" : value);
                      setTicketPage(1);
                    }}
                  >
                    <SelectTrigger className="sm:w-44">
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="__all__">All statuses</SelectItem>
                      {ticketStatuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {ticketStatusConfig[status]?.label ?? status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={ticketEventFilter || "__all__"}
                    onValueChange={(value) => {
                      setTicketEventFilter(value === "__all__" ? "" : value);
                      setTicketPage(1);
                    }}
                  >
                    <SelectTrigger className="sm:w-52">
                      <SelectValue placeholder="All events" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="__all__">All events</SelectItem>
                      {ticketEventsData?.events.map((event) => (
                        <SelectItem key={event.id} value={event.id}>
                          {event.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {ticketsLoading ? (
                <div className="animate-pulse">
                  <div className="h-64 bg-muted" />
                </div>
              ) : ticketsError ? (
                <p className="py-8 text-center text-destructive">Could not load tickets.</p>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Ticket</TableHead>
                          <TableHead>Customer</TableHead>
                          <TableHead>Event / type</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Issued</TableHead>
                          <TableHead>Check-in</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ticketsData?.tickets.map((ticket) => {
                          const config = ticketStatusConfig[ticket.status] ?? {
                            variant: "outline" as const,
                            label: ticket.status,
                          };
                          return (
                            <TableRow key={ticket.id}>
                              <TableCell className="font-medium">{ticket.ticket_number}</TableCell>
                              <TableCell>
                                <p className="font-medium">
                                  {ticket.profiles?.full_name || "Unknown"}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {ticket.profiles?.email || ""}
                                </p>
                              </TableCell>
                              <TableCell>
                                <p>{ticket.events?.name || "Unknown event"}</p>
                                <p className="text-sm text-muted-foreground">
                                  {ticket.ticket_types?.name || "Unknown ticket type"}
                                </p>
                              </TableCell>
                              <TableCell>
                                <Badge variant={config.variant}>{config.label}</Badge>
                              </TableCell>
                              <TableCell>
                                {format(new Date(ticket.created_at), "MMM d, yyyy")}
                              </TableCell>
                              <TableCell>
                                {ticket.checked_in_at
                                  ? format(new Date(ticket.checked_in_at), "MMM d, yyyy h:mm a")
                                  : "—"}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                        {ticketsData?.tickets.length === 0 && (
                          <TableRow>
                            <TableCell
                              colSpan={6}
                              className="py-10 text-center text-muted-foreground"
                            >
                              No tickets match these filters.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                  {ticketsData && ticketsData.totalPages > 1 && (
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={ticketPage === 1}
                        onClick={() => setTicketPage((page) => page - 1)}
                      >
                        Previous
                      </Button>
                      <span className="px-4 text-sm text-muted-foreground">
                        Page {ticketPage} of {ticketsData.totalPages}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={ticketPage === ticketsData.totalPages}
                        onClick={() => setTicketPage((page) => page + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Owner Financial Dashboard</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[...Array(5)].map((_, i) => (
                    <Card key={i} className="transition-shadow hover:shadow-lg dc-interactive">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0">
                            <p className="text-sm text-muted-foreground truncate">Gross Sales</p>
                            <p className={`text-2xl font-bold text-primary`}>
                              ₦{(ownerFinancialDashboard?.grossTicketSales ?? 0).toLocaleString()}
                            </p>
                          </div>
                          <div
                            className={`w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0`}
                          >
                            <DollarSign className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {[...Array(5)].map((_, i) => (
                    <Card key={i} className="transition-shadow hover:shadow-lg dc-interactive">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0">
                            <p className="text-sm text-muted-foreground truncate">
                              Platform Commission
                            </p>
                            <p className={`text-2xl font-bold text-primary`}>
                              ₦{(ownerFinancialDashboard?.platformCommission ?? 0).toLocaleString()}
                            </p>
                          </div>
                          <div
                            className={`w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0`}
                          >
                            <DollarSign className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {[...Array(5)].map((_, i) => (
                    <Card key={i} className="transition-shadow hover:shadow-lg dc-interactive">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0">
                            <p className="text-sm text-muted-foreground truncate">Booking Fees</p>
                            <p className={`text-2xl font-bold text-primary`}>
                              ₦{(ownerFinancialDashboard?.bookingFees ?? 0).toLocaleString()}
                            </p>
                          </div>
                          <div
                            className={`w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0`}
                          >
                            <DollarSign className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {[...Array(5)].map((_, i) => (
                    <Card key={i} className="transition-shadow hover:shadow-lg dc-interactive">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0">
                            <p className="text-sm text-muted-foreground truncate">
                              Promotion Revenue
                            </p>
                            <p className={`text-2xl font-bold text-primary`}>
                              ₦{(ownerFinancialDashboard?.promotionRevenue ?? 0).toLocaleString()}
                            </p>
                          </div>
                          <div
                            className={`w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0`}
                          >
                            <DollarSign className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {[...Array(5)].map((_, i) => (
                    <Card key={i} className="transition-shadow hover:shadow-lg dc-interactive">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0">
                            <p className="text-sm text-muted-foreground truncate">
                              Organiser Earnings
                            </p>
                            <p className={`text-2xl font-bold text-primary`}>
                              ₦{(ownerFinancialDashboard?.organiserEarnings ?? 0).toLocaleString()}
                            </p>
                          </div>
                          <div
                            className={`w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0`}
                          >
                            <DollarSign className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {[...Array(5)].map((_, i) => (
                    <Card key={i} className="transition-shadow hover:shadow-lg dc-interactive">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0">
                            <p className="text-sm text-muted-foreground truncate">
                              Pending Payouts
                            </p>
                            <p className={`text-2xl font-bold text-primary`}>
                              ₦{(ownerFinancialDashboard?.pendingPayouts ?? 0).toLocaleString()}
                            </p>
                          </div>
                          <div
                            className={`w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0`}
                          >
                            <DollarSign className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {[...Array(5)].map((_, i) => (
                    <Card key={i} className="transition-shadow hover:shadow-lg dc-interactive">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0">
                            <p className="text-sm text-muted-foreground truncate">
                              Completed Payouts
                            </p>
                            <p className={`text-2xl font-bold text-primary`}>
                              ₦{(ownerFinancialDashboard?.completedPayouts ?? 0).toLocaleString()}
                            </p>
                          </div>
                          <div
                            className={`w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0`}
                          >
                            <DollarSign className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {[...Array(5)].map((_, i) => (
                    <Card key={i} className="transition-shadow hover:shadow-lg dc-interactive">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0">
                            <p className="text-sm text-muted-foreground truncate">
                              Net Platform Revenue
                            </p>
                            <p className={`text-2xl font-bold text-green-600`}>
                              ₦{(ownerFinancialDashboard?.netPlatformRevenue ?? 0).toLocaleString()}
                            </p>
                          </div>
                          <div
                            className={`w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0`}
                          >
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Toaster position="bottom-right" />

      {/* Create Event Dialog */}
      <Dialog open={createEventDialogOpen} onOpenChange={setCreateEventDialogOpen}>
        <DialogContent className="max-w-[90vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Event</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreateEventSubmit} className="space-y-4 p-4 sm:p-6">
            <div className="space-y-2">
              <Label htmlFor="admin-event-name">Event Name</Label>
              <Input
                id="admin-event-name"
                value={createEventFormData.name}
                onChange={(e) =>
                  setCreateEventFormData({ ...createEventFormData, name: e.target.value })
                }
                required
                placeholder="e.g., Afrobeats Festival Lagos"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-event-description">Description</Label>
              <Textarea
                id="admin-event-description"
                className="min-h-[100px] sm:min-h-[120px]"
                value={createEventFormData.description}
                onChange={(e) =>
                  setCreateEventFormData({
                    ...createEventFormData,
                    description: e.target.value,
                  })
                }
                required
                placeholder="Describe your event..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-event-organizer">Organizer</Label>
              <Select
                value={createEventFormData.organizer_id}
                onValueChange={(v) =>
                  setCreateEventFormData({ ...createEventFormData, organizer_id: v })
                }
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select organizer" />
                </SelectTrigger>
                <SelectContent>
                  {organizersData?.map((org) => (
                    <SelectItem key={org.id} value={org.id}>
                      {org.business_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-event-category">Category</Label>
              <Select
                value={createEventFormData.category}
                onValueChange={(v) =>
                  setCreateEventFormData({ ...createEventFormData, category: v })
                }
                required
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
                <Label htmlFor="admin-event-starts_at">Start Date & Time</Label>
                <Input
                  id="admin-event-starts_at"
                  type="datetime-local"
                  value={createEventFormData.starts_at}
                  onChange={(e) =>
                    setCreateEventFormData({
                      ...createEventFormData,
                      starts_at: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-event-ends_at">End Date & Time</Label>
                <Input
                  id="admin-event-ends_at"
                  type="datetime-local"
                  value={createEventFormData.ends_at}
                  onChange={(e) =>
                    setCreateEventFormData({ ...createEventFormData, ends_at: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-event-venue">Venue</Label>
              <Input
                id="admin-event-venue"
                value={createEventFormData.venue}
                onChange={(e) =>
                  setCreateEventFormData({ ...createEventFormData, venue: e.target.value })
                }
                required
                placeholder="e.g., Eko Convention Center"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="admin-event-address">Address</Label>
                <Input
                  id="admin-event-address"
                  value={createEventFormData.address}
                  onChange={(e) =>
                    setCreateEventFormData({ ...createEventFormData, address: e.target.value })
                  }
                  placeholder="e.g., Plot 1415, Adetokunbo Ademola St, Victoria Island"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-event-city">City</Label>
                <Input
                  id="admin-event-city"
                  value={createEventFormData.city}
                  onChange={(e) =>
                    setCreateEventFormData({ ...createEventFormData, city: e.target.value })
                  }
                  placeholder="Lagos"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-event-banner">Event Poster</Label>
              <div className="space-y-2">
                <div
                  className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => document.getElementById("admin-event-banner")?.click()}
                >
                  <Input
                    id="admin-event-banner"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={handleBannerUpload}
                    disabled={uploadingBanner}
                  />
                  {createEventFormData.banner_url ? (
                    <>
                      <div className="relative max-w-xs">
                        <img
                          src={createEventFormData.banner_url}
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
                            setCreateEventFormData({ ...createEventFormData, banner_url: "" });
                          }}
                          className="absolute top-2 right-2 p-1 bg-destructive/90 text-destructive-foreground rounded-full hover:bg-destructive transition-colors"
                          aria-label="Remove poster"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        Click to change poster
                      </p>
                    </>
                  ) : (
                    <>
                      <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload poster (max 5MB)
                      </p>
                      <p className="text-xs text-muted-foreground">JPEG, PNG, WebP, GIF</p>
                    </>
                  )}
                </div>
                {uploadingBanner && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Uploading...
                  </div>
                )}
              </div>
            </div>
            <DialogFooter className="flex-col sm:flex-row gap-3 w-full">
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
                onClick={() => setCreateEventDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={eventsLoading} className="w-full sm:w-auto">
                Create Event
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Event Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-[90vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Event</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditEventSubmit} className="space-y-4 p-4 sm:p-6">
            <input type="hidden" value={editEventId || ""} name="eventId" />
            <div className="space-y-2">
              <Label htmlFor="edit-event-name">Event Name</Label>
              <Input
                id="edit-event-name"
                value={editFormData.name}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, name: e.target.value })
                }
                required
                placeholder="e.g., Afrobeats Festival Lagos"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-event-description">Description</Label>
              <Textarea
                id="edit-event-description"
                className="min-h-[100px] sm:min-h-[120px]"
                value={editFormData.description}
                onChange={(e) =>
                  setEditFormData({
                    ...editFormData,
                    description: e.target.value,
                  })
                }
                required
                placeholder="Describe your event..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-event-category">Category</Label>
              <Select
                value={editFormData.category}
                onValueChange={(v) =>
                  setEditFormData({ ...editFormData, category: v })
                }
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
                <Label htmlFor="edit-event-starts_at">Start Date & Time</Label>
                <Input
                  id="edit-event-starts_at"
                  type="datetime-local"
                  value={editFormData.starts_at}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      starts_at: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-event-ends_at">End Date & Time</Label>
                <Input
                  id="edit-event-ends_at"
                  type="datetime-local"
                  value={editFormData.ends_at}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, ends_at: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-event-venue">Venue</Label>
              <Input
                id="edit-event-venue"
                value={editFormData.venue}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, venue: e.target.value })
                }
                required
                placeholder="e.g., Eko Convention Center"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-event-address">Address</Label>
                <Input
                  id="edit-event-address"
                  value={editFormData.address}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, address: e.target.value })
                  }
                  placeholder="e.g., Plot 1415, Adetokunbo Ademola St, Victoria Island"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-event-city">City</Label>
                <Input
                  id="edit-event-city"
                  value={editFormData.city}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, city: e.target.value })
                  }
                  placeholder="Lagos"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-event-banner">Event Poster</Label>
              <div className="space-y-2">
                <div
                  className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => document.getElementById("edit-event-banner")?.click()}
                >
                  <Input
                    id="edit-event-banner"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setUploadingBanner(true);
                      const formData = new FormData();
                      formData.append("file", file);
                      fetch("/api/upload", {
                        method: "POST",
                        credentials: "include",
                        body: formData,
                      })
                        .then((res) => {
                          if (!res.ok) throw new Error("Upload failed");
                          return res.json();
                        })
                        .then((data) => {
                          setEditFormData({ ...editFormData, banner_url: data.url });
                          toast.success("Poster uploaded successfully");
                        })
                        .catch((err) => {
                          toast.error(
                            err instanceof Error ? err.message : "Failed to upload poster"
                          );
                        })
                        .finally(() => setUploadingBanner(false));
                      e.target.value = "";
                    }}
                    disabled={uploadingBanner}
                  />
                  {editFormData.banner_url ? (
                    <>
                      <div className="relative max-w-xs">
                        <img
                          src={editFormData.banner_url}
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
                            setEditFormData({ ...editFormData, banner_url: "" });
                          }}
                          className="absolute top-2 right-2 p-1 bg-destructive/90 text-destructive-foreground rounded-full hover:bg-destructive transition-colors"
                          aria-label="Remove poster"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        Click to change poster
                      </p>
                    </>
                  ) : (
                    <>
                      <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload poster (max 5MB)
                      </p>
                      <p className="text-xs text-muted-foreground">JPEG, PNG, WebP, GIF</p>
                    </>
                  )}
                </div>
                {uploadingBanner && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Uploading...
                  </div>
                )}
              </div>
            </div>
            <DialogFooter className="flex-col sm:flex-row gap-3 w-full">
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
                onClick={() => setEditDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={eventsLoading} className="w-full sm:w-auto">
                Update Event
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Overview | DETTYCONNECT" },
      {
        name: "description",
        content: "Review DETTYCONNECT platform activity and administration tools.",
      },
      { property: "og:title", content: "Admin Overview | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Review DETTYCONNECT platform activity and administration tools.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdminDashboard,
});
