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
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import brandLogo from "@/assets/dettyconnect-community-logo.png.asset.json";

type UserRole = "customer" | "organizer" | "admin" | "staff" | null;
type AppPath =
  | "/"
  | "/discover"
  | "/account"
  | "/organizer"
  | "/admin"
  | "/login"
  | "/signup";

interface NavUser {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
}

type NavAction =
  | {
      to: AppPath;
      label: string;
      icon: LucideIcon;
      variant?: "default";
    }
  | {
      onClick: () => Promise<void>;
      label: string;
      icon: LucideIcon;
    };

function BrandLogo({ className }: { className: string }) {
  return (
    <img
      src={brandLogo.url}
      alt="DETTYCONNECT — Find, Connect, Experience"
      className={cn("block w-auto object-contain", className)}
      width={1545}
      height={919}
    />
  );
}

function AuthAction({
  item,
  compact = false,
  onNavigate,
}: {
  item: NavAction;
  compact?: boolean;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;
  const variant = item.variant === "default" ? "default" : "ghost";

  if ("to" in item) {
    return (
      <Button
        key={item.label}
        asChild
        size={compact ? "default" : "sm"}
        variant={variant}
        className={cn("w-full justify-start sm:w-auto", compact && "h-11")}
      >
        <Link to={item.to} onClick={onNavigate}>
          <Icon aria-hidden="true" />
          {item.label}
        </Link>
      </Button>
    );
  }

  return (
    <Button
      key={item.label}
      type="button"
      size={compact ? "default" : "sm"}
      variant="ghost"
      className={cn("w-full justify-start sm:w-auto", compact && "h-11")}
      onClick={() => {
        void item.onClick();
        onNavigate?.();
      }}
    >
      <Icon aria-hidden="true" />
      {item.label}
    </Button>
  );
}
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

  const navLinks: { to: AppPath; label: string }[] = [
    { to: "/", label: "Events" },
    { to: "/discover", label: "Discover" },
  ];

  const authLinks: NavAction[] = user
    ? [
        { to: "/account", label: "My Tickets", icon: Ticket },
        ...(user.role === "organizer" || user.role === "admin"
          ? [{ to: "/organizer" as const, label: "Organizer", icon: Users }]
          : []),
        ...(user.role === "admin"
          ? [{ to: "/admin" as const, label: "Admin", icon: LayoutDashboard }]
          : []),
        { label: "Sign out", icon: LogOut, onClick: signOut },
      ]
    : [
        { to: "/login", label: "Sign in", icon: LogIn },
        { to: "/signup", label: "Get Started", icon: User, variant: "default" },
      ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav
        className="container mx-auto grid h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 md:grid-cols-[auto_1fr_auto]"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="w-fit shrink-0"
          aria-label="DETTYCONNECT home"
        >
          <BrandLogo className="h-14 md:h-16" />
        </Link>

        <div className="hidden min-w-0 items-center justify-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={location.pathname === link.to ? "page" : undefined}
              className={cn(
                "text-sm font-medium transition-colors hover:text-foreground",
                location.pathname === link.to ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            {loading ? (
              <div className="h-9 w-36 animate-pulse rounded-sm bg-muted" aria-hidden="true" />
            ) : (
              authLinks.map((item) => <AuthAction key={item.label} item={item} />)
            )}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="border-t border-border bg-background px-4 py-4 md:hidden">
          <div className="container mx-auto grid gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "rounded-sm px-3 py-3 text-sm font-medium transition-colors",
                  location.pathname === link.to
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 border-t border-border" />
            {loading ? (
              <div className="h-11 animate-pulse rounded-sm bg-muted" aria-hidden="true" />
            ) : (
              <div className="grid gap-1">
                {authLinks.map((item) => (
                  <AuthAction
                    key={item.label}
                    item={item}
                    compact
                    onNavigate={() => setMobileMenuOpen(false)}
                  />
                ))}
              </div>
            )}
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
      <footer className="border-t border-border bg-background">
        <div className="container mx-auto px-4 py-12 md:py-14">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_2fr] md:items-start">
            <div>
              <Link to="/" className="inline-flex w-fit" aria-label="DETTYCONNECT home">
                <BrandLogo className="h-16 md:h-20" />
              </Link>
              <p className="mt-3 text-xs font-semibold uppercase text-muted-foreground">
                Find · Connect · Experience
              </p>
            </div>
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3"
            >
              <div className="grid content-start gap-3">
                <h2 className="text-sm font-semibold text-foreground">Explore</h2>
                <Link to="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Events</Link>
                <Link to="/discover" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Discover</Link>
              </div>
              <div className="grid content-start gap-3">
                <h2 className="text-sm font-semibold text-foreground">For organisers</h2>
                <Link to="/organizer/apply" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Host an event</Link>
                <Link to="/organizer" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Organizer dashboard</Link>
              </div>
              <div className="grid content-start gap-3">
                <h2 className="text-sm font-semibold text-foreground">Your account</h2>
                <Link to="/account" className="text-sm text-muted-foreground transition-colors hover:text-foreground">My tickets</Link>
                <Link to="/login" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Sign in</Link>
              </div>
            </nav>
          </div>
          <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} DETTYCONNECT. All rights reserved.</p>
            <p>Lagos, Nigeria</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
