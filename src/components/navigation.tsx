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
            className="flex items-center gap-2 font-display font-bold text-xl text-foreground"
          >
            DETTYCONNECT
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
          className="flex items-center gap-2 font-display font-bold text-xl text-foreground"
          aria-label="DETTYCONNECT Home"
        >
          <span className="text-primary">DETTY</span>CONNECT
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
      <footer className="border-t bg-muted/30 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} DETTYCONNECT. Lagos, What's the Move?</p>
        </div>
      </footer>
    </div>
  );
}
