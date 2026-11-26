import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Camera,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  Ticket,
  User,
  ScanLine,
  RefreshCw,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { validateTicket } from "@/lib/validate-ticket";
import { requireOrganizer, assertAuthorized, getOrganizerId, type AuthContext } from "@/lib/authz";

interface OrganizerEvent {
  id: string;
  name: string;
  status: string;
}

export const getOrganizerEventsForCheckin = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    const authResult = await requireOrganizer(context as AuthContext | undefined);
    assertAuthorized(authResult);

    const organizerId = await getOrganizerId(context!.userId);
    if (!organizerId) throw new Error("Not an organizer");

    const { data, error } = await supabase
      .from("events")
      .select("id, name, status")
      .eq("organizer_id", organizerId)
      .in("status", ["published", "cancelled"])
      .order("starts_at", { ascending: true });

    if (error) throw error;
    return data as OrganizerEvent[];
  });

interface CheckinResult {
  valid: boolean;
  status: "valid" | "already_used" | "invalid" | "wrong_event" | "unauthorized";
  ticket?: {
    id: string;
    ticket_number: string;
    event_id: string;
    event_name: string;
    ticket_type: string;
    user_name: string;
  };
  message: string;
}

function CheckinPage() {
  const { data: events, isLoading: eventsLoading } = useQuery({
    queryKey: ["organizer-events-checkin"],
    queryFn: () => getOrganizerEventsForCheckin(),
  });

  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [ticketNumber, setTicketNumber] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<CheckinResult | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startScanner = async () => {
    if (!videoRef.current) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setIsScanning(true);
      toast.info("Camera started. Please use manual entry for now.");
    } catch (err) {
      toast.error("Camera access denied");
      console.error(err);
    }
  };

  const handleValidate = async (scannedTicketNumber: string, scannedEventId: string) => {
    if (!selectedEventId || selectedEventId !== scannedEventId) {
      toast.error("Scanned ticket is for a different event");
      return;
    }

    try {
      const result = await validateTicket({
        ticketNumber: scannedTicketNumber,
        eventId: scannedEventId,
      });
      setScanResult(result);

      if (result.valid) {
        toast.success(`Valid ticket: ${result.ticket?.user_name} - ${result.ticket?.ticket_type}`);
      } else {
        toast.error(result.message);
      }
    } catch (err) {
      toast.error("Validation failed");
      console.error(err);
    }
  };

  const handleManualValidate = async () => {
    if (!ticketNumber.trim() || !selectedEventId) {
      toast.error("Enter ticket number and select event");
      return;
    }

    try {
      const result = await validateTicket({
        ticketNumber: ticketNumber.trim(),
        eventId: selectedEventId,
      });
      setScanResult(result);

      if (result.valid) {
        toast.success(`Valid ticket: ${result.ticket?.user_name} - ${result.ticket?.ticket_type}`);
      } else {
        toast.error(result.message);
      }
      setTicketNumber("");
    } catch (err) {
      toast.error("Validation failed");
      console.error(err);
    }
  };

  const stopScanner = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  const statusConfig: Record<string, { color: string; icon: React.ReactNode; label: string }> = {
    valid: {
      color: "bg-green-500/10 text-green-500 border-green-500/20",
      icon: <CheckCircle className="h-5 w-5" />,
      label: "Valid",
    },
    already_used: {
      color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
      icon: <XCircle className="h-5 w-5" />,
      label: "Already Used",
    },
    invalid: {
      color: "bg-destructive/10 text-destructive border-destructive/20",
      icon: <AlertCircle className="h-5 w-5" />,
      label: "Invalid",
    },
    wrong_event: {
      color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
      icon: <AlertCircle className="h-5 w-5" />,
      label: "Wrong Event",
    },
    unauthorized: {
      color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
      icon: <AlertCircle className="h-5 w-5" />,
      label: "Unauthorized",
    },
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">Ticket Check-in</h1>
        <p className="text-muted-foreground mt-1">Scan or enter ticket numbers to validate entry</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Scanner</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                {isScanning && videoRef.current ? (
                  <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white">
                    <ScanLine className="h-16 w-16 mb-4 opacity-50" />
                    <p className="text-lg">Camera inactive</p>
                    <p className="text-sm opacity-70">Select an event and start scanning</p>
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-3/4 h-1/2 border-2 border-white/50 rounded-lg" />
                </div>
              </div>
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={isScanning ? stopScanner : startScanner}
                  disabled={!selectedEventId || eventsLoading}
                  className="flex-1 gap-2"
                  variant={isScanning ? "destructive" : "default"}
                  size="lg"
                >
                  {isScanning ? (
                    <>
                      <RefreshCw className="h-5 w-5 animate-spin" />
                      Stop Scanning
                    </>
                  ) : (
                    <>
                      <Camera className="h-5 w-5" />
                      Start Scanner
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleManualValidate}
                  disabled={!ticketNumber.trim() || !selectedEventId}
                  className="flex-1 gap-2"
                  variant="outline"
                  size="lg"
                >
                  <Ticket className="h-5 w-5" />
                  Validate Manually
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Manual Entry</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="event-select" className="block text-sm font-medium mb-2">
                    Select Event
                  </Label>
                  <select
                    id="event-select"
                    value={selectedEventId || ""}
                    onChange={(e) => setSelectedEventId(e.target.value || null)}
                    disabled={eventsLoading}
                    className="w-full p-3 border rounded-md bg-background"
                  >
                    <option value="">Choose an event...</option>
                    {events?.map((event) => (
                      <option key={event.id} value={event.id}>
                        {event.name} ({event.status})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="ticket-number" className="block text-sm font-medium mb-2">
                    Ticket Number
                  </Label>
                  <Input
                    id="ticket-number"
                    value={ticketNumber}
                    onChange={(e) => setTicketNumber(e.target.value)}
                    placeholder="Enter ticket number (e.g., DC-ABC123-DEF456-GHI789)"
                    className="font-mono"
                    disabled={isScanning}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Ticket className="h-5 w-5" />
                Last Scan Result
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              {scanResult ? (
                <div className="space-y-4">
                  <div
                    className={`p-4 rounded-lg border flex items-center gap-3 ${
                      statusConfig[scanResult.status]?.color || "bg-muted border-border"
                    }`}
                  >
                    {statusConfig[scanResult.status]?.icon}
                    <span className="font-semibold capitalize">
                      {statusConfig[scanResult.status]?.label}
                    </span>
                  </div>

                  {scanResult.ticket && (
                    <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <User className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Attendee</p>
                          <p className="font-medium">{scanResult.ticket.user_name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Ticket className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Ticket Type</p>
                          <p className="font-medium">{scanResult.ticket.ticket_type}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Ticket className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Ticket Number</p>
                          <p className="font-mono text-sm">{scanResult.ticket.ticket_number}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="text-sm text-muted-foreground text-center">{scanResult.message}</p>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <ScanLine className="h-16 w-16 mx-auto mb-4 opacity-30" />
                  <p>No scans yet</p>
                  <p className="text-sm mt-1">Select an event and start scanning</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {events?.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <span className="text-sm font-medium">{event.name}</span>
                    <Badge variant={event.status === "published" ? "default" : "secondary"}>
                      {event.status}
                    </Badge>
                  </div>
                ))}
                {(!events || events.length === 0) && (
                  <p className="text-center text-muted-foreground py-4">No events found</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Toaster position="bottom-right" />
    </div>
  );
}

export const Route = createFileRoute("/organizer/checkin")({
  head: () => ({
    meta: [
      { title: "Event Check-In | DETTYCONNECT" },
      {
        name: "description",
        content: "Use the DETTYCONNECT organizer check-in tools for event entry validation.",
      },
      { property: "og:title", content: "Event Check-In | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Use the DETTYCONNECT organizer check-in tools for event entry validation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckinPage,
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
