import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Loader2,
  Users,
  Building2,
  Mail,
  Phone,
  FileText,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { requireAuth, assertAuthorized, type AuthContext } from "@/lib/authz";
import { applyOrganizer } from "@/lib/neon-queries";

export const applyOrganizerFn = createServerFn({ method: "POST" })
  .validator(
    (data: { business_name: string; contact_email: string; phone: string; description: string }) =>
      data,
  )
  .handler(async ({ data, context }) => {
    const authResult = await requireAuth(context as AuthContext | undefined);
    assertAuthorized(authResult);

    return applyOrganizer(context!.userId, data);
  });

function OrganizerApplyPage() {
  const [businessName, setBusinessName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await applyOrganizerFn({
        data: {
          business_name: businessName,
          contact_email: contactEmail,
          phone,
          description,
        },
      });
      toast.success("Application submitted! We'll review it within 24-48 hours.");
      window.location.href = "/organizer";
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Application failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-display font-bold text-2xl text-foreground mb-6"
          >
            <span className="text-primary">DETTY</span>CONNECT
          </Link>
          <h1 className="font-display text-3xl font-bold">Become an Organizer</h1>
          <p className="text-muted-foreground mt-2">
            Start selling tickets for your events on DETTYCONNECT
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Organizer Application</CardTitle>
            <CardDescription>Fill in your business details to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="business_name">Business/Organization Name</Label>
                <Input
                  id="business_name"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g., Lagos Events Co."
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact_email">Contact Email</Label>
                <Input
                  id="contact_email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="events@yourbusiness.com"
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 801 234 5678"
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">About Your Business</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us about your organization, the types of events you host, and your experience..."
                  className="min-h-[120px]"
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-muted-foreground">
                    <p className="font-medium mb-1">What happens next?</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Our team reviews your application (24-48 hours)</li>
                      <li>You'll receive an email with the decision</li>
                      <li>Once approved, you can create events and sell tickets</li>
                      <li>Access the organizer dashboard to manage everything</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Already applied?{" "}
            <Link to="/organizer" className="text-primary hover:underline">
              Check status
            </Link>
          </p>
        </div>
      </div>
      <Toaster position="bottom-right" />
    </div>
  );
}

export const Route = createFileRoute("/organizer/apply")({
  head: () => ({
    meta: [
      { title: "Become an Organizer | DETTYCONNECT" },
      {
        name: "description",
        content: "Apply to host and manage events with DETTYCONNECT.",
      },
      { property: "og:title", content: "Become an Organizer | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Apply to host and manage events with DETTYCONNECT.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrganizerApplyPage,
  beforeLoad: async ({ context }) => {
    const session = await (await import("@/lib/auth")).auth.api.getSession({
      headers: (context as any)?.request?.headers || new Headers(),
    });
    if (!session) {
      throw { redirect: "/login" };
    }
  },
});