import { Link, useLoaderData, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { createServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  getOrganizerEvents,
  updateEventStatusFn,
} from "@/lib/neon-queries";
import { createAdminEventFn } from "@/admin.server";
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
  Calendar,
  MapPin,
  Image,
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { EventItem } from "@/lib/events";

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
  latitude: string | null;
  longitude: string | null;
  status: string;
  is_featured: boolean;
  organizer_id?: string;
  ticket_types: {
    id: string;
    name: string;
    price_ngn: number;
    total_quantity: number;
  }[];
}

function OrganizerEventTable({ events }: { events: OrganizerEvent[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Event</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Ticket Types</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {events.map((event) => {
          const ticketTypeNames = event.ticket_types
            .map((t) => t.name)
            .join(", ") || "No ticket types";
          return (
            <TableRow key={event.id}>
              <TableCell>
                <div>
                  <p className="font-medium">{event.name}</p>
                  <p className="text-sm text-muted-foreground">{event.city}</p>
                </div>
              </TableCell>
              <TableCell>{event.category}</TableCell>
              <TableCell>
                <Badge variant="default">{event.status}</Badge>
              </TableCell>
              <TableCell>
                {format(new Date(event.starts_at), "MMM d, yyyy")}
              </TableCell>
              <TableCell>{ticketTypeNames}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      window.location.href = `/events/${event.slug}`;
                    }}
                  >
                    View
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

function CreateEventForm({
  onSubmit,
  onClose,
  initialData,
}: {
  onSubmit: (data: {
    name: string;
    description: string;
    category: string;
    starts_at: string;
    ends_at: string;
    venue: string;
    address: string;
    city: string;
    banner_url: string;
  }) => void;
  onClose: () => void;
  initialData?: {
    name: string;
    description: string;
    category: string;
    starts_at: string;
    ends_at: string;
    venue: string;
    address: string;
    city: string;
    banner_url: string;
  };
}) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    category: initialData?.category || "",
    starts_at: initialData?.starts_at || "",
    ends_at: initialData?.ends_at || "",
    venue: initialData?.venue || "",
    address: initialData?.address || "",
    city: initialData?.city || "",
    banner_url: initialData?.banner_url || "",
  });

  const [uploading, setUploading] = useState(false);

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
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
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      onSubmit({
        name: formData.name,
        description: formData.description,
        category: formData.category,
        starts_at: formData.starts_at,
        ends_at: formData.ends_at,
        venue: formData.venue,
        address: formData.address,
        city: formData.city,
        banner_url: formData.banner_url,
      });
      toast.success("Event created!");
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to create event");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:p-6">
      <div className="space-y-2">
        <Label htmlFor="organizer-event-name">Event Name</Label>
        <Input
          id="organizer-event-name"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          required
          placeholder="e.g., Afrobeats Festival Lagos"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="organizer-event-description">Description</Label>
        <Textarea
          id="organizer-event-description"
          className="min-h-[100px] sm:min-h-[120px]"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          required
          placeholder="Describe your event..."
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="organizer-event-category">Category</Label>
        <Select
          value={formData.category}
          onValueChange={(v) => setFormData({ ...formData, category: v })}
          required
        >
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Music">Music</SelectItem>
            <SelectItem value="Festival">Festival</SelectItem>
            <SelectItem value="Technology">Technology</SelectItem>
            <SelectItem value="Food & Drink">Food & Drink</SelectItem>
            <SelectItem value="Business">Business</SelectItem>
            <SelectItem value="Networking">Networking</SelectItem>
            <SelectItem value="Arts">Arts</SelectItem>
            <SelectItem value="Sports">Sports</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="organizer-event-starts_at">Start Date & Time</Label>
          <Input
            id="organizer-event-starts_at"
            type="datetime-local"
            value={formData.starts_at}
            onChange={(e) => setFormData({ ...formData, starts_at: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="organizer-event-ends_at">End Date & Time</Label>
          <Input
            id="organizer-event-ends_at"
            type="datetime-local"
            value={formData.ends_at}
            onChange={(e) => setFormData({ ...formData, ends_at: e.target.value })}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="organizer-event-venue">Venue</Label>
        <Input
          id="organizer-event-venue"
          value={formData.venue}
          onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
          required
          placeholder="e.g., Eko Convention Center"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="organizer-event-address">Address</Label>
          <Input
            id="organizer-event-address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="e.g., Plot 1415, Adetokunbo Ademola St, Victoria Island"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="organizer-event-city">City</Label>
          <Input
            id="organizer-event-city"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            placeholder="Lagos"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="organizer-event-banner">Event Poster</Label>
        <div className="space-y-2">
          <div
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => document.getElementById("organizer-event-banner")?.click()}
          >
            <Input
              id="organizer-event-banner"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={handleBannerUpload}
              disabled={uploading}
            />
            {formData.banner_url ? (
              <>
                <div className="relative max-w-xs">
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
          {uploading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Uploading...
            </div>
          )}
        </div>
      </div>
      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={uploading} className="w-full sm:w-auto">
          Create Event
        </Button>
      </div>
    </form>
  );
}

function OrganizerEventsPage() {
  const { data: eventsData, isLoading } = useQuery({
    queryKey: ["organizer-events"],
    queryFn: () => getOrganizerEvents(),
  });

  const [createEventDialogOpen, setCreateEventDialogOpen] = useState(false);

  return (
    <div className="dc-container py-8 md:py-12">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold">My Events</h1>
        <p className="text-muted-foreground mt-1">Events you've created</p>
      </div>

      <Button
        variant="outline"
        onClick={() => setCreateEventDialogOpen(true)}
        className="mb-4"
      >
        <Plus className="h-4 w-4" />
        Create Event
      </Button>

      {createEventDialogOpen && (
        <Dialog open={createEventDialogOpen} onOpenChange={setCreateEventDialogOpen}>
          <DialogContent className="max-w-[90vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <CreateEventForm
              onSubmit={async (data) => {
                try {
                  await createAdminEventFn({ data });
                  await queryClient.invalidateQueries({ queryKey: ["organizer-events"] });
                  toast.success("Event created as draft!");
                  setCreateEventDialogOpen(false);
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : "Failed to create event");
                }
              }}
              onClose={() => setCreateEventDialogOpen(false)}
              initialData={undefined}
            />
          </DialogContent>
        </Dialog>
      )}

      {isLoading ? (
        <div className="animate-pulse">
          <div className="h-64 bg-muted" />
        </div>
      ) : (
        eventsData?.events.length > 0 ? (
          <OrganizerEventTable events={eventsData.events} />
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">
              No events found. Create your first event above.
            </p>
          </div>
        )
      )}
    </div>
  );
}

export const Route = createFileRoute("/organizer/events")({
  component: function OrganizerEventsPage() {
    return <OrganizerEventsPage />;
  },
});