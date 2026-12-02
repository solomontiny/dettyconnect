import { Link, createFileRoute, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle, AlertCircle, Mail } from "lucide-react";
import { verifyEmail } from "./verify-email.server";
import { resendVerificationEmail } from "./resend-verification.server";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { BrandLogo } from "@/components/navigation";

function VerifyEmailPage() {
  const search = useSearch({ from: "/verify-email" });
  const token = search.token as string | undefined;

  const [isVerifying, setIsVerifying] = useState(true);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendSent, setResendSent] = useState(false);

  useEffect(() => {
    if (!token) {
      setResult({ success: false, message: "Invalid verification link. Please request a new one." });
      setIsVerifying(false);
      return;
    }

    verifyEmail({ data: { token } })
      .then(setResult)
      .catch((err) => setResult({ success: false, message: err.message || "Verification failed" }))
      .finally(() => setIsVerifying(false));
  }, [token]);

  const handleResend = async () => {
    if (resendLoading) return;
    setResendLoading(true);
    try {
      await resendVerificationEmail({ data: {} });
      setResendSent(true);
      toast.success("Verification email sent. Please check your inbox.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to send verification email");
    } finally {
      setResendLoading(false);
    }
  };

  if (isVerifying) {
    return (
      <div className="min-h-[calc(100vh-11rem)] bg-background py-12 md:py-16 flex items-center">
        <div className="dc-container">
          <div className="mx-auto w-full max-w-[420px] dc-animate-in text-center">
            <Link to="/" className="inline-flex items-center mb-6" aria-label="DETTYCONNECT Home">
              <BrandLogo className="h-8" />
            </Link>
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Verifying your email...</p>
          </div>
        </div>
        <Toaster position="bottom-right" />
      </div>
    );
  }

  const isSuccess = result?.success ?? false;

  return (
    <div className="min-h-[calc(100vh-11rem)] bg-background py-12 md:py-16 flex items-center">
      <div className="dc-container">
        <div className="mx-auto w-full max-w-[420px] dc-animate-in">
          <div className="mb-8">
            <Link to="/" className="inline-flex items-center mb-6" aria-label="DETTYCONNECT Home">
              <BrandLogo className="h-8" />
            </Link>
          </div>

          <div className="rounded-sm border border-border bg-background p-6 sm:p-8 text-center">
            {isSuccess ? (
              <>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
                  Email verified!
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your account has been verified. You can now sign in.
                </p>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-destructive" />
                </div>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
                  Verification failed
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  {result?.message || "This verification link is invalid or has expired."}
                </p>
              </>
            )}

            {!isSuccess && (
              <div className="mt-8 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground mb-4">
                  Need a new verification link?
                </p>
                <Button
                  variant="outline"
                  className="w-full gap-2"
                  onClick={handleResend}
                  disabled={resendLoading || resendSent}
                >
                  {resendLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : resendSent ? (
                    <>
                      <Mail className="h-4 w-4" />
                      Email sent
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" />
                      Resend verification email
                    </>
                  )}
                </Button>
              </div>
            )}

            <div className="mt-6">
              <Link
                to={isSuccess ? "/login" : "/signup"}
                className="inline-flex items-center justify-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                {isSuccess ? "Sign in" : "Create account"}
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Toaster position="bottom-right" />
    </div>
  );
}

export const Route = createFileRoute("/verify-email")({
  validateSearch: (search) => ({
    token: (search as Record<string, unknown>)["token"] as string | undefined,
  }),
  head: () => ({
    meta: [
      { title: "Verify Email | DETTYCONNECT" },
      {
        name: "description",
        content: "Verify your DETTYCONNECT account email address.",
      },
      { property: "og:title", content: "Verify Email | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Verify your DETTYCONNECT account email address.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VerifyEmailPage,
});