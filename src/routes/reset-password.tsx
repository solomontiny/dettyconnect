import { Link, createFileRoute, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { resetPassword } from "./reset-password.server";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { BrandLogo } from "@/components/navigation";

function ResetPasswordPage() {
  const search = useSearch({ from: "/reset-password" });
  const token = search.token as string | undefined;

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!token) {
    return (
      <div className="min-h-[calc(100vh-11rem)] bg-background py-12 md:py-16 flex items-center">
        <div className="dc-container">
          <div className="mx-auto w-full max-w-[420px] dc-animate-in text-center">
            <Link to="/" className="inline-flex items-center mb-6" aria-label="DETTYCONNECT Home">
              <BrandLogo className="h-8" />
            </Link>
            <div className="mb-8">
              <AlertCircle className="w-16 h-16 text-destructive/50 mx-auto mb-4" />
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
                Invalid reset link
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                This password reset link is missing or invalid. Please request a new one.
              </p>
            </div>
            <Link to="/forgot-password">
              <Button variant="outline" className="gap-2">
                Request new link
              </Button>
            </Link>
          </div>
        </div>
        <Toaster position="bottom-right" />
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setIsLoading(true);
    try {
      await resetPassword({ data: { token, newPassword: password } });
      setIsSuccess(true);
      toast.success("Password has been reset. You can now sign in.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to reset password");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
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
                Password reset successful
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Your password has been updated. You can now sign in with your new password.
              </p>
            </div>
            <Link to="/login">
              <Button className="gap-2">Sign in</Button>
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
              Create new password
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Your new password must be different from previous passwords.
            </p>
          </div>

          <div className="rounded-sm border border-border bg-background p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-xs font-semibold uppercase tracking-[0.08em]"
                >
                  New Password
                </Label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 pl-10 pr-10 bg-background"
                    required
                    minLength={8}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className="text-xs font-semibold uppercase tracking-[0.08em]"
                >
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-11 pl-10 pr-10 bg-background"
                    required
                    minLength={8}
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
                    Resetting...
                  </>
                ) : (
                  "Reset password"
                )}
              </Button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            <Link
              to="/login"
              className="font-semibold text-foreground hover:underline underline-offset-4"
            >
              Back to Sign In
            </Link>
          </p>
        </div>
      </div>
      <Toaster position="bottom-right" />
    </div>
  );
}

export const Route = createFileRoute("/reset-password")({
  validateSearch: (search) => ({
    token: (search as Record<string, unknown>)["token"] as string | undefined,
  }),
  head: () => ({
    meta: [
      { title: "Reset Password | DETTYCONNECT" },
      {
        name: "description",
        content: "Reset your DETTYCONNECT account password.",
      },
      { property: "og:title", content: "Reset Password | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Reset your DETTYCONNECT account password.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResetPasswordPage,
});
