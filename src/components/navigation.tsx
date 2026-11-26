import { Link, useLocation, Outlet } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Ticket,
  Users,
  LayoutDashboard,
  LogIn,
  User,
  LogOut,
  ShoppingBag,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

type UserRole = "customer" | "organizer" | "admin" | "staff" | null;

interface NavUser {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
}

interface NavLink {
  href: string;
  label: string;
  icon: React.ForwardRefExoticComponent<
    Omit<React.SVGProps<SVGSVGElement>, "ref"> & { ref?: React.Ref<SVGSVGElement> }
  >;
  onClick?: () => void;
  variant?: "default";
}

export function Navigation() {
  const [user, setUser] = useState<NavUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name")
          .eq("id", session.user.id)
          .single();

        const { data: roles } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", session.user.id);

        const role = roles?.[0]?.role ?? null;

        setUser({
          id: session.user.id,
          email: session.user.email ?? "",
          full_name: profile?.full_name ?? session.user.email ?? "User",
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
    await supabase.auth.signOut();
    setUser(null);
  }

  const navLinks = [
    { href: "/", label: "Events" },
    { href: "/discover", label: "Discover" },
  ];

  const authLinks: NavLink[] = user
    ? [
        { href: "/account", label: "My Tickets", icon: Ticket },
        ...(user.role === "organizer" || user.role === "admin"
          ? [{ href: "/organizer", label: "Organizer", icon: Users }]
          : []),
        ...(user.role === "admin"
          ? [{ href: "/admin", label: "Admin", icon: LayoutDashboard }]
          : []),
        { href: "#", label: "Sign out", icon: LogOut, onClick: signOut },
      ]
    : [
        { href: "/login", label: "Sign in", icon: LogIn },
        { href: "/signup", label: "Get Started", icon: User, variant: "default" },
      ];

  if (loading) {
    return (
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link
            to="/"
            className="flex items-center gap-2"
          >
            <img
              src="/DETTYCONNECT-logo-transparent.png"
              alt="DETTYCONNECT"
              className="h-8 w-auto"
              width="200"
              height="100"
            />
          </Link>
          <div className="flex items-center gap-4">
            <div className="h-8 w-20 animate-pulse bg-muted rounded" />
            <div className="h-8 w-20 animate-pulse bg-muted rounded" />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav
        className="container mx-auto flex h-16 items-center justify-between px-4"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="flex items-center gap-2"
          aria-label="DETTYCONNECT Home"
        >
          <img
            src="/DETTYCONNECT-logo-transparent.png"
            alt="DETTYCONNECT"
            className="h-8 w-auto md:h-9"
            width="200"
            height="100"
          />
        </Link>

        <div className="hidden md:flex md:items-center md:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location.pathname === link.href ? "text-primary" : "text-muted-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex sm:items-center sm:gap-3">
            {authLinks.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                onClick={link.onClick}
                className={cn(
                  "inline-flex items-center gap-2 text-sm font-medium transition-colors",
                  link.variant === "default"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 rounded-md"
                    : "text-muted-foreground hover:text-foreground h-9 px-3 rounded-md",
                )}
              >
                {link.icon && <link.icon className="h-4 w-4" aria-hidden="true" />}
                {link.label}
              </Link>
            ))}
          </div>

          <button
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden border-t bg-background px-4 py-4">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  location.pathname === link.href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t my-2" />
            {authLinks.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                onClick={() => {
                  link.onClick?.();
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  link.variant === "default"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent",
                )}
              >
                {link.icon && <link.icon className="h-5 w-5" aria-hidden="true" />}
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t bg-muted/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
            <div className="md:col-span-1">
              <Link to="/" className="block mb-6" aria-label="DETTYCONNECT Home">
                <img
                  src="/DETTYCONNECT-logo-transparent.png"
                  alt="DETTYCONNECT"
                  className="h-10 w-auto"
                  width="200"
                  height="100"
                />
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs">
                Lagos' premier event discovery and ticketing platform. Find, connect,
                and experience the best events in the city.
              </p>
            </div>
            <nav aria-label="Quick links">
              <h3 className="font-semibold text-foreground mb-4">Explore</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/discover" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    All Events
                  </Link>
                </li>
                <li>
                  <Link to="/discover?featured=true" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Featured Events
                  </Link>
                </li>
                <li>
                  <Link to="/discover?time=tonight" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Happening Tonight
                  </Link>
                </li>
                <li>
                  <Link to="/discover?city=Lagos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Trending in Lagos
                  </Link>
                </li>
              </ul>
            </nav>
            <nav aria-label="Organizer links">
              <h3 className="font-semibold text-foreground mb-4">For Organizers</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/organizer/apply" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Host an Event
                  </Link>
                </li>
                <li>
                  <Link to="/organizer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Organizer Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/organizer/checkin" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Check-in App
                  </Link>
                </li>
              </ul>
            </nav>
            <nav aria-label="Support links">
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/login" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/signup" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Create Account
                  </Link>
                </li>
                <li>
                  <Link to="/account" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    My Tickets
                  </Link>
                </li>
                <li>
                  <a href="mailto:support@dettyconnect.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Contact Support
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="mt-10 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} DETTYCONNECT. Lagos, What&apos;s the Move?
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://twitter.com/DettyConnect"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/dettyconnect"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-.126-1.28-.072-1.687-.072-4.947zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/dettyconnect"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
