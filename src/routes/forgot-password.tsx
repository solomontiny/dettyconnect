import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Mail, ArrowLeft } from "lucide-react";
import { forgotPassword } from "./forgot-password.server";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { BrandLogo } from "@/components/navigation";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await forgotPassword({ data: { email } });
      setIsSubmitted(true);
      toast.success("If an account exists, a password reset link has been sent.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to send reset link");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[calc(100vh-11rem)] bg-background py-12 md:py-16 flex items-center">
        <div className="dc-container">
          <div className="mx-auto w-full max-w-[420px] dc-animate-in text-center">
            <Link to="/" className="inline-flex items-center mb-6" aria-label="DETTYCONNECT Home">
              <BrandLogo className="h-8" />
            </Link>
            <div className="mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
                Check your email
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                If an account exists for <strong>{email}</strong>, you'll receive a password reset
                link shortly.
              </p>
            </div>
            <Link to="/login">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Sign In
              </Button>
            </Link>
          </div>
        </div>
        <Toaster position="bottom-right" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-11rem)] bg-background py-12 md:py-16 flex items-center">
      <div className="dc-container">
        <div className="mx-auto w-full max-w-[420px] dc-animate-in">
          <div className="mb-8">
            <Link to="/" className="inline-flex items-center mb-6" aria-label="DETTYCONNECT Home">
              <BrandLogo className="h-8" />
            </Link>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Reset Password
            </p>
            <h1 className="mt-1.5 font-display text-4xl font-extrabold tracking-tight text-foreground">
              Forgot your password?
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Enter your email and we'll send you a link to reset your password.
            </p>
          </div>

          <div className="rounded-sm border border-border bg-background p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-xs font-semibold uppercase tracking-[0.08em]"
                >
                  Email
                </Label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 pl-10 bg-background"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="h-11 w-full rounded-sm font-semibold"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  "Send reset link"
                )}
              </Button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Remember your password?{" "}
            <Link
              to="/login"
              className="font-semibold text-foreground hover:underline underline-offset-4"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
      <Toaster position="bottom-right" />
    </div>
  );
}

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Forgot Password | DETTYCONNECT" },
      {
        name: "description",
        content: "Request a password reset link for your DETTYCONNECT account.",
      },
      { property: "og:title", content: "Forgot Password | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Request a password reset link for your DETTYCONNECT account.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ForgotPasswordPage,
});
