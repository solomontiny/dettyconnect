import { Link, useParams, useLoaderData, createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  MapPin,
  Ticket,
  QrCode,
  CheckCircle,
  AlertCircle,
  Download,
  Share2,
  Loader2,
  ArrowLeft,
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
  requireAuth,
  requireTicketOwnership,
  assertAuthorized,
  type AuthContext,
} from "@/lib/authz";

interface TicketWithDetails {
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

export const getTicketDetails = createServerFn({ method: "GET" })
  .validator((ticketId: string) => ticketId)
  .handler(async ({ data: ticketId, context }) => {
    const authResult = await requireAuth(context as AuthContext | undefined);
    assertAuthorized(authResult);

    const ownershipResult = await requireTicketOwnership(
      context as AuthContext | undefined,
      ticketId,
    );
    assertAuthorized(ownershipResult);

    const { data, error } = await supabase
      .from("tickets")
      .select(
        `
        *,
        events (id, name, slug, starts_at, ends_at, venue, city, banner_url, category),
        ticket_types (name, price_ngn)
      `,
      )
      .eq("id", ticketId)
      .single();

    if (error || !data) throw new Error("Ticket not found");
    return data as TicketWithDetails;
  });

function TicketDetailPage() {
  const params = useParams({ from: "/tickets/$ticketId", strict: true });
  const { ticketId } = params;

  const {
    data: ticket,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["ticket", ticketId],
    queryFn: () => getTicketDetails(ticketId),
    enabled: !!ticketId,
  });

  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const qrCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ticket) return;
    const generateQRCode = async () => {
      try {
        const QRCode = (await import("qrcode")).default;
        const data = JSON.stringify({
          ticketNumber: ticket.ticket_number,
          eventId: ticket.event_id,
          ticketId: ticket.id,
        });
        const dataUrl = await QRCode.toDataURL(data, {
          width: 256,
          margin: 2,
          color: { dark: "#000000", light: "#ffffff" },
        });
        setQrCodeDataUrl(dataUrl);
      } catch (err) {
        console.error("QR generation failed:", err);
      }
    };
    generateQRCode();
  }, [ticket]);

  const downloadQR = () => {
    if (!qrCodeDataUrl) return;
    const link = document.createElement("a");
    link.href = qrCodeDataUrl;
    link.download = `ticket-${ticket?.ticket_number}.png`;
    link.click();
  };

  const shareTicket = async () => {
    if (!ticket) return;
    try {
      await navigator.share({
        title: ticket.events.name,
        text: `My ticket for ${ticket.events.name}`,
        url: window.location.href,
      });
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        toast.error("Failed to share");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
        <p className="text-muted-foreground">Loading ticket...</p>
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <AlertCircle className="h-16 w-16 text-destructive/50 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Ticket Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The ticket you're looking for doesn't exist or you don't have access to it.
        </p>
        <Link to="/account">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Tickets
          </Button>
        </Link>
      </div>
    );
  }

  const event = ticket.events;
  const ticketType = ticket.ticket_types;
  const isValid = ticket.status === "valid";
  const isUsed = ticket.status === "used";

  const statusConfig = isValid
    ? { label: "Valid", color: "bg-primary/20 text-primary border-primary/20", icon: CheckCircle }
    : isUsed
      ? { label: "Used", color: "bg-primary/20 text-primary border-primary/20", icon: CheckCircle }
      : { label: ticket.status, color: "bg-gray-800 text-muted-foreground", icon: AlertCircle };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Link
          to="/account"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Tickets
        </Link>

        <div className="max-w-3xl mx-auto">
          <div className="relative aspect-video md:aspect-[16/9] max-h-[400px] overflow-hidden rounded-xl mb-6">
            {event.banner_url ? (
              <img src={event.banner_url} alt={event.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                <Ticket className="h-24 w-24 text-muted-foreground/50" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={statusConfig.color}>{statusConfig.label}</Badge>
                <Badge variant="secondary">{event.category}</Badge>
              </div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-white mt-2">
                {event.name}
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ticket className="h-5 w-5" />
                  Ticket Details
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground">Ticket Type</p>
                    <p className="font-medium">{ticketType.name}</p>
                  </div>
                  <span className="font-medium text-primary">
                    {ticketType.price_ngn === 0
                      ? "Free"
                      : `₦${ticketType.price_ngn.toLocaleString()}`}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground">Ticket Number</p>
                    <p className="font-mono font-medium">{ticket.ticket_number}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground">Purchased</p>
                    <p className="font-medium">
                      {format(new Date(ticket.created_at), "MMM d, yyyy h:mm a")}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Event Details
                </CardTitle>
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
              </CardContent>
            </Card>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5" />
                QR Code for Entry
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-center py-8">
                {qrCodeDataUrl ? (
                  <div className="inline-block p-4 bg-white rounded-lg shadow">
                    <img src={qrCodeDataUrl} alt="QR Code for ticket entry" className="w-64 h-64" />
                  </div>
                ) : (
                  <div className="w-64 h-64 mx-auto bg-muted rounded-lg flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                )}
                <p className="mt-4 text-sm text-muted-foreground">
                  Present this QR code at the venue for entry. Do not share this code with anyone.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button
                    variant="outline"
                    className="gap-2"
                    onClick={downloadQR}
                    disabled={!qrCodeDataUrl}
                  >
                    <Download className="h-4 w-4" />
                    Download QR
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={shareTicket}>
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Important Information</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Valid for one entry only</p>
                  <p>This ticket cannot be reused once scanned at the venue.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                <Calendar className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Arrive early</p>
                  <p>
                    Doors open 1 hour before the event start time. Late entry may not be guaranteed.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                <Ticket className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Bring valid ID</p>
                  <p>
                    You may be asked to present a government-issued ID matching the ticket holder
                    name.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">No refunds after entry</p>
                  <p>
                    Once your ticket has been scanned, refunds are not available for any reason.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Toaster position="bottom-right" />
    </div>
  );
}

export const Route = createFileRoute("/tickets/$ticketId")({
  head: () => ({
    meta: [
      { title: "Ticket Details | DETTYCONNECT" },
      {
        name: "description",
        content: "View your DETTYCONNECT event ticket and its current status.",
      },
      { property: "og:title", content: "Ticket Details | DETTYCONNECT" },
      {
        property: "og:description",
        content: "View your DETTYCONNECT event ticket and its current status.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TicketDetailPage,
  beforeLoad: async ({ context }) => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      throw { redirect: "/login" };
    }
  },
});
