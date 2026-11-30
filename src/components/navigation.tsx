import { Link, useLocation, Outlet } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Menu,
  Ticket,
  Users,
  LayoutDashboard,
  LogIn,
  User,
  LogOut,
  Search,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { authClient } from "@/integrations/better-auth/auth-client";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type UserRole = "customer" | "organizer" | "admin" | "staff" | null;
type AuthNavHref = "/account" | "/organizer" | "/admin" | "/login" | "/signup";

interface NavUser {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
}

interface AuthNavItem {
  href?: AuthNavHref;
  label: string;
  icon: LucideIcon;
  onClick?: () => void;
  variant?: "default";
}

export function BrandLogo({ className }: { className?: string }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const [useAnimatedLogo, setUseAnimatedLogo] = useState(false);

  // Preload the animated GIF
  useEffect(() => {
    const img = new Image();
    img.src = "/dettyconnect-logo-reveal.gif";
    img.onload = () => setUseAnimatedLogo(true);
    img.onerror = () => setLogoFailed(true);
  }, []);

  if (logoFailed || !useAnimatedLogo) {
    return (
      <img
        src="/DETTYCONNECT-logo-transparent.png"
        alt="DETTYCONNECT"
        className={cn("h-10 w-auto md:h-12 lg:h-14 object-contain", className)}
        width={240}
        height={120}
        onError={() => setLogoFailed(true)}
      />
    );
  }

  return (
    <img
      src="/dettyconnect-logo-reveal.gif"
      alt="DETTYCONNECT"
      className={cn("h-10 w-auto md:h-12 lg:h-14 object-contain", className)}
      width={240}
      height={120}
      onError={() => setLogoFailed(true)}
    />
  );
}

export function Navigation() {
  const [user, setUser] = useState<NavUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  async function checkAuth() {
    try {
      const client = await authClient;
      const session = await client["getSession"]();
      if (session.data?.session && session.data?.user) {
        const dbUser = session.data.user;
        const userId = dbUser.id;

        // Get profile and roles from the server
        const profileRes = await fetch(`/api/user/profile`, {
          headers: { "Content-Type": "application/json" },
        });
        const profile = await profileRes.json();

        const rolesRes = await fetch(`/api/user/roles`, {
          headers: { "Content-Type": "application/json" },
        });
        const roles = await rolesRes.json();

        const role = (roles?.roles?.[0] as UserRole | undefined) ?? null;

        setUser({
          id: userId,
          email: dbUser.email ?? "",
          full_name: profile?.full_name ?? dbUser.email ?? "User",
          role,
        });
      }
    } catch (error) {
      console.error("Auth check failed:", error);
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    const client = await authClient;
    await client["signOut"]();
    setUser(null);
    setMobileMenuOpen(false);
  }


  const navLinks = [
    { href: "/", label: "Events" },
    { href: "/discover", label: "Discover" },
    { href: "/organizer/apply", label: "Host an Event" },
  ] as const;

  const authLinks: AuthNavItem[] = user
    ? [
        { href: "/account", label: "My Tickets", icon: Ticket },
        ...(user.role === "organizer" || user.role === "admin"
          ? ([{ href: "/organizer", label: "Organizer", icon: Users }] as const)
          : []),
        { label: "Sign out", icon: LogOut, onClick: signOut },
      ]
    : [
        { href: "/login", label: "Sign in", icon: LogIn },
        { href: "/signup", label: "Get Started", icon: User, variant: "default" },
      ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <nav
        className="dc-container flex h-16 md:h-[72px] items-center justify-between gap-6"
        aria-label="Main navigation"
      >
        <div className="flex items-center gap-8 lg:gap-10">
          <Link
            to="/"
            className="flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 rounded-xs"
            aria-label="DETTYCONNECT Home"
          >
            <BrandLogo />
          </Link>

          <div className="hidden md:flex md:items-center md:gap-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "relative py-1 text-sm font-medium transition-colors duration-200",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-foreground"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/discover"
            className="hidden lg:inline-flex items-center gap-2 border border-border bg-secondary/60 px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors duration-200 hover:border-foreground/30 hover:text-foreground rounded-sm"
            aria-label="Search Lagos events"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Search events, venues...</span>
          </Link>

          {loading ? (
            <div className="hidden sm:flex items-center gap-2.5" aria-hidden="true">
              <div className="h-9 w-16 animate-pulse rounded-sm bg-secondary" />
              <div className="h-9 w-24 animate-pulse rounded-sm bg-secondary" />
            </div>
          ) : (
            <div className="hidden sm:flex sm:items-center sm:gap-2">
              {authLinks.map((item) => {
                const Icon = item.icon;
                if (!item.href) {
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.onClick}
                      className="dc-interactive inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-sm px-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" aria-hidden={true} />
                      {item.label}
                    </button>
                  );
                }
                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={cn(
                      "dc-interactive inline-flex h-9 items-center gap-1.5 rounded-sm text-sm font-medium",
                      item.variant === "default"
                        ? "bg-foreground px-4 text-background hover:bg-foreground/90"
                        : "px-3 text-muted-foreground hover:bg-secondary hover:text-foreground",
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden={true} />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          )}

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-secondary cursor-pointer"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[88vw] max-w-sm border-l border-border bg-background p-6 flex flex-col"
            >
              <SheetHeader className="border-b border-border pb-4 text-left">
                <SheetTitle className="flex items-center">
                  <BrandLogo className="h-7" />
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-1 flex-col justify-between py-6">
                <div className="space-y-1.5">
                  <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Browse
                  </p>
                  {navLinks.map((link) => {
                    const isActive = location.pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        to={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-sm px-3 py-3 text-base font-medium transition-colors",
                          isActive
                            ? "bg-foreground text-background"
                            : "text-foreground hover:bg-secondary",
                        )}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                      </Link>
                    );
                  })}

                  <Link
                    to="/discover"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-sm px-3 py-3 text-base font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                    <span>Search events</span>
                  </Link>
                </div>

                <div className="border-t border-border pt-6 space-y-2">
                  <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Account
                  </p>
                  {authLinks.map((item) => {
                    const Icon = item.icon;
                    if (!item.href) {
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={item.onClick}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-sm px-3 py-3 text-left text-base font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        >
                          <Icon className="h-4 w-4" aria-hidden={true} />
                          <span>{item.label}</span>
                        </button>
                      );
                    }
                    return (
                      <Link
                        key={item.label}
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-sm px-3 py-3 text-base font-medium transition-colors",
                          item.variant === "default"
                            ? "bg-foreground text-background hover:bg-foreground/90"
                            : "text-foreground hover:bg-secondary",
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden={true} />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border bg-secondary/45 py-16 md:py-20">
        <div className="dc-container">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-14 lg:gap-12">
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center mb-5" aria-label="DETTYCONNECT Home">
                <BrandLogo className="h-9" />
              </Link>
              <p className="text-sm leading-relaxed text-muted-foreground max-w-xs">
                Lagos&apos; curated event discovery and ticketing platform. From Afrobeats concerts
                to rooftop sundowners and founder mixers.
              </p>
            </div>

            <nav aria-label="Quick links" className="lg:col-span-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4">
                Explore
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/discover"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    All Events
                  </Link>
                </li>
                <li>
                  <Link
                    to="/discover"
                    search={{ featured: "true" }}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Featured Events
                  </Link>
                </li>
                <li>
                  <Link
                    to="/discover"
                    search={{ city: "Lagos" }}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Lagos Moves
                  </Link>
                </li>
                <li>
                  <Link
                    to="/discover"
                    search={{ category: "Music" }}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Concerts & Music
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Organizer links" className="lg:col-span-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4">
                For Organizers
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/organizer/apply"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Host an Event
                  </Link>
                </li>
                <li>
                  <Link
                    to="/organizer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Organizer Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    to="/organizer/checkin"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Check-in App
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Support links" className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4">
                Account
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/login"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link
                    to="/signup"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Create Account
                  </Link>
                </li>
                <li>
                  <Link
                    to="/account"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    My Tickets
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:support@dettyconnect.com"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Support
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Admin links" className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4">
                Platform
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/admin"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-14 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} DETTYCONNECT. Lagos, What&apos;s the Move?
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://twitter.com/DettyConnect"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Twitter"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/dettyconnect"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-.126-1.28-.072-1.687-.072-4.947zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/dettyconnect"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227.792 24 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}