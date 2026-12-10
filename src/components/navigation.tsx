import { Link, useLocation, Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { useEffect, useState, createContext, useContext } from "react";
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
  Twitter,
  Instagram,
  Linkedin,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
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

interface AuthContextType {
  user: NavUser | null;
  loading: boolean;
  refreshAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider");
  }
  return context;
}

let authCheckPromise: Promise<void> | null = null;
let lastAuthCheck = 0;
const AUTH_CHECK_TTL = 30000; // 30 seconds

export function BrandLogo({ className }: { className?: string }) {
  const [useAnimatedLogo, setUseAnimatedLogo] = useState(false);

  // Preload the animated GIF on client only
  useEffect(() => {
    const img = new Image();
    img.src = "/dettyconnect-logo-reveal.gif";
    img.onload = () => setUseAnimatedLogo(true);
  }, []);

  // Always render the static logo first to avoid hydration mismatch
  // The GIF will swap in on the client once loaded
  return (
    <img
      src={useAnimatedLogo ? "/dettyconnect-logo-reveal.gif" : "/DETTYCONNECT-logo-transparent.png"}
      alt="DETTYCONNECT"
      className={cn("h-10 w-auto md:h-12 lg:h-14 object-contain", className)}
      width={240}
      height={120}
      suppressHydrationWarning
    />
  );
}

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<NavUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  const checkAuth = async () => {
    const now = Date.now();
    if (authCheckPromise && now - lastAuthCheck < AUTH_CHECK_TTL) {
      return authCheckPromise;
    }

    authCheckPromise = (async () => {
      lastAuthCheck = now;
      try {
        const baseUrl =
          typeof window !== "undefined"
            ? `${window.location.origin}/api/auth/get-session`
            : "/api/auth/get-session";
        const response = await fetch(baseUrl, {
          credentials: "include",
          headers: { Accept: "application/json" },
        });
        const session = response.ok ? await response.json() : null;
        if (session?.session && session?.user) {
          const dbUser = session.user;
          const userId = dbUser.id;

          // Get profile and roles from the server
          const [profileRes, rolesRes] = await Promise.all([
            fetch(`/api/user/profile`, { headers: { "Content-Type": "application/json" } }),
            fetch(`/api/user/roles`, { headers: { "Content-Type": "application/json" } }),
          ]);
          const [profile, roles] = await Promise.all([profileRes.json(), rolesRes.json()]);

          const role = (roles?.roles?.[0] as UserRole | undefined) ?? null;

          setUser({
            id: userId,
            email: dbUser.email ?? "",
            full_name: profile?.full_name ?? dbUser.email ?? "User",
            role,
          });
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    })();

    return authCheckPromise;
  };

  const refreshAuth = async () => {
    authCheckPromise = null;
    lastAuthCheck = 0;
    await checkAuth();
  };

  useEffect(() => {
    setMounted(true);
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, refreshAuth }}>{children}</AuthContext.Provider>
  );
}

export function Navigation() {
  const { user, loading, refreshAuth } = useAuthContext();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  async function signOut() {
    const baseUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/api/auth/sign-out`
        : "/api/auth/sign-out";
    await fetch(baseUrl, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });
    await refreshAuth();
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

  // Render nothing for auth area until mounted to avoid hydration mismatch
  const renderAuthArea = () => {
    if (!mounted) {
      return (
        <div className="hidden sm:flex items-center gap-2.5" aria-hidden="true">
          <div className="h-9 w-16 animate-pulse rounded-sm bg-secondary" />
          <div className="h-9 w-24 animate-pulse rounded-sm bg-secondary" />
        </div>
      );
    }

    return (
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
                  ? "bg-foreground px-4 text-background transition-colors duration-300 hover:bg-amber-700"
                  : "px-3 text-muted-foreground transition-colors duration-300 hover:bg-secondary hover:text-amber-800",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden={true} />
              {item.label}
            </Link>
          );
        })}
      </div>
    );
  };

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
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-amber-800",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-amber-700"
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
            className="hidden lg:inline-flex items-center gap-2 border border-border bg-secondary/60 px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors duration-300 hover:border-amber-700/50 hover:text-amber-800 rounded-sm"
            aria-label="Search Lagos events"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Search events, venues...</span>
          </Link>

          {renderAuthArea()}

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
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="border-t border-border bg-secondary/45 py-16 md:py-20">
          <div className="dc-container">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-14 lg:gap-12">
              <div className="lg:col-span-4">
                <Link
                  to="/"
                  className="inline-flex items-center mb-5"
                  aria-label="DETTYCONNECT Home"
                >
                  <BrandLogo className="h-9" />
                </Link>
                <p className="text-sm leading-relaxed text-muted-foreground max-w-xs">
                  Lagos&apos; curated event discovery and ticketing platform. From Afrobeats
                  concerts to rooftop sundowners and founder mixers.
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
                  <Twitter className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://instagram.com/dettyconnect"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://linkedin.com/company/dettyconnect"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </AuthProvider>
  );
}
