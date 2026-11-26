import { Link, useLoaderData, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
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
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { requireAdmin, assertAuthorized, type AuthContext } from "@/lib/authz";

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
  category: string;
  status: string;
  starts_at: string;
  city: string;
  organizer_id: string;
  created_at: string;
  organizers: { business_name: string; user_id: string } | null;
  profiles: { full_name: string; email: string } | null;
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

export const getAdminStats = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    const authResult = await requireAdmin(context as AuthContext | undefined);
    if (!authResult.authorized)
      return { totalUsers: 0, totalEvents: 0, totalOrders: 0, totalRevenue: 0 };

    const [
      { count: totalUsers },
      { count: totalEvents },
      { count: totalOrders },
      { data: revenueData },
    ] = await Promise.all([
      supabase.from("profiles").select("*", { count: "exact", head: true }),
      supabase.from("events").select("*", { count: "exact", head: true }),
      supabase.from("orders").select("*", { count: "exact", head: true }),
      supabase.from("orders").select("amount_ngn").eq("payment_status", "paid"),
    ]);

    const totalRevenue = revenueData?.reduce((sum, o) => sum + o.amount_ngn, 0) ?? 0;

    return {
      totalUsers: totalUsers ?? 0,
      totalEvents: totalEvents ?? 0,
      totalOrders: totalOrders ?? 0,
      totalRevenue,
    };
  });

export const getAdminUsers = createServerFn({ method: "GET" })
  .validator((search: { q?: string; role?: string; page?: string; limit?: string }) => search)
  .handler(async ({ search, context }) => {
    const authResult = await requireAdmin(context as AuthContext | undefined);
    if (!authResult.authorized)
      return { users: [] as AdminUser[], totalCount: 0, page: 1, totalPages: 0 };

    const { q, role, page = "1", limit = "20" } = search;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;

    let query = supabase
      .from("profiles")
      .select(
        `
        *,
        user_roles (role),
        organizers (verification_status)
      `,
        { count: "exact" },
      )
      .order("created_at", { ascending: false })
      .range(from, to);

    if (q) {
      query = query.or(`full_name.ilike.%${q}%,email.ilike.%${q}%`);
    }

    if (role) {
      query = query.filter("user_roles.role", "eq", role);
    }

    const { data, error, count } = await query;

    if (error) throw error;

    return {
      users: (
        data as Array<{
          id: string;
          email: string;
          full_name: string;
          created_at: string;
          user_roles?: Array<{ role: string }>;
          organizers?: { verification_status: string } | null;
        }>
      ).map((u) => ({
        id: u.id,
        email: u.email,
        full_name: u.full_name,
        created_at: u.created_at,
        roles: u.user_roles?.map((r) => r.role) ?? [],
        organizers: u.organizers ?? null,
      })) as AdminUser[],
      totalCount: count ?? 0,
      page: pageNum,
      totalPages: Math.ceil((count ?? 0) / limitNum),
    };
  });

export const getAdminEvents = createServerFn({ method: "GET" })
  .validator((search: { q?: string; status?: string; page?: string; limit?: string }) => search)
  .handler(async ({ search, context }) => {
    const authResult = await requireAdmin(context as AuthContext | undefined);
    if (!authResult.authorized)
      return { events: [] as AdminEvent[], totalCount: 0, page: 1, totalPages: 0 };

    const { q, status, page = "1", limit = "20" } = search;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;

    let query = supabase
      .from("events")
      .select(
        `
        *,
        organizers (business_name, user_id),
        profiles (full_name, email)
      `,
        { count: "exact" },
      )
      .order("created_at", { ascending: false })
      .range(from, to);

    if (q) {
      query = query.or(`name.ilike.%${q}%,description.ilike.%${q}%`);
    }
    if (status) {
      query = query.eq("status", status);
    }

    const { data, error, count } = await query;

    if (error) throw error;

    return {
      events: data as AdminEvent[],
      totalCount: count ?? 0,
      page: pageNum,
      totalPages: Math.ceil((count ?? 0) / limitNum),
    };
  });

export const getAdminOrders = createServerFn({ method: "GET" })
  .validator((search: { status?: string; page?: string; limit?: string }) => search)
  .handler(async ({ search, context }) => {
    const authResult = await requireAdmin(context as AuthContext | undefined);
    if (!authResult.authorized)
      return { orders: [] as AdminOrder[], totalCount: 0, page: 1, totalPages: 0 };

    const { status, page = "1", limit = "20" } = search;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;

    let query = supabase
      .from("orders")
      .select(
        `
        *,
        events (name),
        profiles (full_name, email)
      `,
        { count: "exact" },
      )
      .order("created_at", { ascending: false })
      .range(from, to);

    if (status) {
      query = query.eq("payment_status", status);
    }

    const { data, error, count } = await query;

    if (error) throw error;

    return {
      orders: data as AdminOrder[],
      totalCount: count ?? 0,
      page: pageNum,
      totalPages: Math.ceil((count ?? 0) / limitNum),
    };
  });

export const updateUserRole = createServerFn({ method: "POST" })
  .validator((data: { userId: string; role: string; action: "add" | "remove" }) => data)
  .handler(async ({ data, context }) => {
    const authResult = await requireAdmin(context as AuthContext | undefined);
    if (!authResult.authorized) throw new Error("Admin access required");

    if (data.action === "add") {
      const { error } = await supabase
        .from("user_roles")
        .insert({ user_id: data.userId, role: data.role })
        .onConflict("user_id, role")
        .ignore();
      if (error) throw error;
    } else {
      const { error } = await supabase
        .from("user_roles")
        .delete()
        .eq("user_id", data.userId)
        .eq("role", data.role);
      if (error) throw error;
    }
    return { success: true };
  });

export const updateEventStatus = createServerFn({ method: "POST" })
  .validator((data: { eventId: string; status: string }) => data)
  .handler(async ({ data, context }) => {
    const authResult = await requireAdmin(context as AuthContext | undefined);
    if (!authResult.authorized) throw new Error("Admin access required");

    const { error } = await supabase
      .from("events")
      .update({ status: data.status })
      .eq("id", data.eventId);
    if (error) throw error;
    return { success: true };
  });

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [userSearch, setUserSearch] = useState("");
  const [eventSearch, setEventSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("");
  const [eventStatusFilter, setEventStatusFilter] = useState("");
  const [userPage, setUserPage] = useState(1);
  const [eventPage, setEventPage] = useState(1);
  const [orderPage, setOrderPage] = useState(1);
  const [orderStatusFilter, setOrderStatusFilter] = useState("");

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: () => getAdminStats(),
  });

  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ["admin-users", userSearch, userRoleFilter, userPage],
    queryFn: () => getAdminUsers({ q: userSearch, role: userRoleFilter, page: String(userPage) }),
  });

  const { data: eventsData, isLoading: eventsLoading } = useQuery({
    queryKey: ["admin-events", eventSearch, eventStatusFilter, eventPage],
    queryFn: () =>
      getAdminEvents({ q: eventSearch, status: eventStatusFilter, page: String(eventPage) }),
  });

  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: ["admin-orders", orderStatusFilter, orderPage],
    queryFn: () => getAdminOrders({ status: orderStatusFilter, page: String(orderPage) }),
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

  if (statsLoading) {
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
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Platform administration and moderation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-3xl font-bold">{stats?.totalUsers ?? 0}</p>
              </div>
              <Users className="h-10 w-10 text-muted-foreground/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Events</p>
                <p className="text-3xl font-bold">{stats?.totalEvents ?? 0}</p>
              </div>
              <Ticket className="h-10 w-10 text-primary/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-3xl font-bold">{stats?.totalOrders ?? 0}</p>
              </div>
              <DollarSign className="h-10 w-10 text-muted-foreground/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-3xl font-bold">₦{(stats?.totalRevenue ?? 0).toLocaleString()}</p>
              </div>
              <Shield className="h-10 w-10 text-primary/50" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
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
                    <Link to="/organizer">Create Test Event</Link>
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
                <CardTitle>Platform Health</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-gray-800/50 rounded-lg">
                    <p className="text-2xl font-bold">Operational</p>
                    <p className="text-sm text-muted-foreground">Database</p>
                  </div>
                  <div className="p-4 bg-gray-800/50 rounded-lg">
                    <p className="text-2xl font-bold">Operational</p>
                    <p className="text-sm text-muted-foreground">Payments</p>
                  </div>
                  <div className="p-4 bg-gray-800/50 rounded-lg">
                    <p className="text-2xl font-bold">Operational</p>
                    <p className="text-sm text-muted-foreground">Auth</p>
                  </div>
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
                  <Select value={userRoleFilter} onValueChange={setUserRoleFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All roles" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All roles</SelectItem>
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
                                    onClick={() =>
                                      updateUserRole({
                                        userId: user.id,
                                        role,
                                        action: user.roles.includes(role) ? "remove" : "add",
                                      })
                                    }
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
                  <Select value={eventStatusFilter} onValueChange={setEventStatusFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All statuses</SelectItem>
                      {eventStatuses.map((s) => (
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
                                        onClick={() =>
                                          updateEventStatus({ eventId: event.id, status })
                                        }
                                      >
                                        {status}
                                      </Button>
                                    ))}
                                </div>
                              </TableCell>
                            </TableRow>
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
                  <Select value={orderStatusFilter} onValueChange={setOrderStatusFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All statuses</SelectItem>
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
      </Tabs>

      <Toaster position="bottom-right" />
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
    if (!roles?.some((r) => r.role === "admin")) {
      throw { redirect: "/" };
    }
  },
});
