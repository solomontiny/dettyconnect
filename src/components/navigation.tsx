import { Link, useLocation, Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { useEffect, useState, createContext, useContext } from "react";
import {
  Menu,
  Ticket,
  Users,
  LogIn,
  User,
  LogOut,
  Search,
  ArrowUpRight,
  Globe,
  ChevronDown,
  Shield,
  Check,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getUserProfileFn, getUserRolesFn } from "@/routes/api/user/server";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/lib/i18n";
import { Footer } from "./footer";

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
  return (
    <img
      src="/DETTYCONNECT-logo-transparent.png"
      alt="DETTYCONNECT"
      className={cn("h-12 w-auto object-contain md:h-14", className)}
      width={180}
      height={108}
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

          // Get profile and roles from server functions
          const [profile, rolesData] = await Promise.all([getUserProfileFn(), getUserRolesFn()]);

          const role = (rolesData?.roles?.[0] as UserRole | undefined) ?? null;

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
  const {
    t,
    currentCountry,
    currentLanguage,
    currentCurrency,
    availableCountries,
    availableLanguages,
    availableCurrencies,
    setCountry,
    setLanguage,
    setCurrency,
    countryLanguages,
  } = useI18n();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localeMenuOpen, setLocaleMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setLocaleMenuOpen(false);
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
    { href: "/", label: t("nav.events") },
    { href: "/discover", label: t("nav.discover") },
    { href: "/near-you", label: t("nav.nearYou") },
    { href: "/organizer/apply", label: t("nav.hostEvent") },
  ] as const;

  const authLinks: AuthNavItem[] = user
    ? [
        { href: "/account", label: t("nav.myTickets"), icon: Ticket },
        ...(user.role === "organizer" || user.role === "admin"
          ? ([{ href: "/organizer", label: t("nav.organizer"), icon: Users }] as const)
          : []),
        ...(user.role === "admin"
          ? ([{ href: "/admin", label: t("nav.admin"), icon: Shield }] as const)
          : []),
        { label: t("nav.signOut"), icon: LogOut, onClick: signOut },
      ]
    : [
        { href: "/login", label: t("nav.signIn"), icon: LogIn },
        { href: "/signup", label: t("nav.getStarted"), icon: User, variant: "default" },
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
        {/* Locale Selector */}
        <div className="relative" onMouseLeave={() => setLocaleMenuOpen(false)}>
          <button
            type="button"
            onClick={() => setLocaleMenuOpen(!localeMenuOpen)}
            className="dc-interactive inline-flex h-9 items-center gap-1.5 rounded-sm px-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
            aria-expanded={localeMenuOpen}
            aria-haspopup="true"
            aria-label={t("settings.country")}
          >
            <Globe className="h-4 w-4" aria-hidden={true} />
            <span>
              {currentCountry.flag} {currentCountry.name}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${localeMenuOpen ? "rotate-180" : ""}`}
              aria-hidden={true}
            />
          </button>
          {localeMenuOpen && (
            <div className="absolute right-0 top-full mt-1 z-50 w-56 rounded-sm border border-border bg-background shadow-lg py-1">
              <div className="px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground border-b border-border">
                {t("settings.country")}
              </div>
              {availableCountries.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => {
                    setCountry(country.code);
                    setLocaleMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-secondary ${
                    country.code === currentCountry.code
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  <span>{country.flag}</span>
                  <span>{country.name}</span>
                  {country.code === currentCountry.code && (
                    <Check className="h-4 w-4 ml-auto text-primary" />
                  )}
                </button>
              ))}
              <hr className="my-1 border-border" />
              <div className="px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground border-b border-border">
                {t("settings.language")}
              </div>
              {countryLanguages.map((language) => (
                <button
                  key={language.code}
                  type="button"
                  onClick={() => {
                    setLanguage(language.code);
                    setLocaleMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-secondary ${
                    language.code === currentLanguage.code
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  <span>{language.nativeName}</span>
                  {language.code === currentLanguage.code && (
                    <Check className="h-4 w-4 ml-auto text-primary" />
                  )}
                </button>
              ))}
              <hr className="my-1 border-border" />
              <div className="px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                {t("settings.currency")}
              </div>
              {availableCurrencies.map((currency) => (
                <button
                  key={currency.code}
                  type="button"
                  onClick={() => {
                    setCurrency(currency.code);
                    setLocaleMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-secondary ${
                    currency.code === currentCurrency.code
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  <span>
                    {currency.symbol} {currency.code}
                  </span>
                  <span className="text-muted-foreground">{currency.name}</span>
                  {currency.code === currentCurrency.code && (
                    <Check className="h-4 w-4 ml-auto text-primary" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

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
            <span>{t("nav.searchPlaceholder")}</span>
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
              className="w-[88vw] max-w-sm border-l border-border bg-background p-6 flex flex-col overflow-y-auto overflow-x-hidden"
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
                    <span>{t("nav.searchPlaceholder")}</span>
                  </Link>
                </div>

                {/* Locale Selector in Mobile Menu */}
                <div className="border-t border-border pt-4 pb-4 space-y-3">
                  <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {t("settings.country")}
                  </p>
                  <Select onValueChange={setCountry}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={t("settings.selectCountry")} />
                    </SelectTrigger>
                    <SelectContent>
                      {availableCountries.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          {country.flag} {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {t("settings.language")}
                  </p>
                  <Select onValueChange={setLanguage}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={t("settings.selectLanguage")} />
                    </SelectTrigger>
                    <SelectContent>
                      {countryLanguages.map((language) => (
                        <SelectItem key={language.code} value={language.code}>
                          {language.nativeName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {t("settings.currency")}
                  </p>
                  <Select onValueChange={setCurrency}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={t("settings.selectCurrency")} />
                    </SelectTrigger>
                    <SelectContent>
                      {availableCurrencies.map((currency) => (
                        <SelectItem key={currency.code} value={currency.code}>
                          {currency.symbol} {currency.code} - {currency.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="border-t border-border pt-6 space-y-2">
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
  const { t } = useI18n();
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="bg-foreground text-background">
          <div className="dc-container py-12 md:py-16 lg:py-20">
            <div className="grid grid-cols-1 gap-9 border-b border-background/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
              <div className="max-w-sm lg:pr-8">
                <Link
                  to="/"
                  className="mb-4 inline-flex items-center"
                  aria-label="DETTYCONNECT Home"
                >
                  <BrandLogo className="h-10 md:h-11 brightness-0 invert" />
                </Link>
                <p className="font-display text-xl md:text-2xl font-semibold tracking-tight mb-3">
                  {t("hero.title").split("?")[0]}
                </p>
                <p className="max-w-xs text-sm leading-relaxed text-background/65 mb-6">
                  Find your next event, bring your people, and make the night count.
                </p>
                <div className="flex items-center gap-4">
                  <a
                    href="#"
                    className="text-background/50 hover:text-background transition-colors"
                    aria-label="Twitter"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4a4.5 4.5 0 0 0 1.3 3.5 4 4 0 0 1-1.8-.5v.05A4.5 4.5 0 0 0 6 16.5 4.5 4.5 0 0 1 2 15a12.6 12.6 0 0 0 6.7 2.1 4.5 4.5 0 0 1-2-.07 4.5 4.5 0 0 0 4.2 3.1 9 9 0 0 1-5.5 1.8 12.8 12.8 0 0 0 6.9 2c8.3 0 12.8-6.9 12.8-12.8v-.6a9.2 9.2 0 0 0 2.5-5.2 9.3 9.3 0 0 1-2.6 1.7z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="text-background/50 hover:text-background transition-colors"
                    aria-label="Instagram"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919 4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073 4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.446-10.807c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44s.646-1.44 1.44-1.44c.795 0 1.44.645 1.44 1.44z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="text-background/50 hover:text-background transition-colors"
                    aria-label="LinkedIn"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>

              <nav aria-label="Explore links">
                <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-background/90">
                  {t("footer.explore")}
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link
                      to="/discover"
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.allEvents")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/near-you"
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.nearYou")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/discover"
                      search={{ featured: "true" }}
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.featured")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/discover"
                      search={{ city: "Lagos" }}
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.lagosMoves")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/discover"
                      search={{ category: "Music" }}
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.concerts")}
                    </Link>
                  </li>
                </ul>
              </nav>

              <nav aria-label="Organizer links">
                <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-background/90">
                  {t("footer.forOrganizers")}
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link
                      to="/organizer/apply"
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.hostEvent")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/organizer"
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.organizerDashboard")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/organizer/checkin"
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.checkinApp")}
                    </Link>
                  </li>
                </ul>
              </nav>

              <nav aria-label="Account links">
                <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-background/90">
                  {t("footer.account")}
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link
                      to="/login"
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.signIn")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/signup"
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.createAccount")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/account"
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.myTickets")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/admin"
                      className="text-sm text-background/65 transition-colors hover:text-amber-300"
                    >
                      {t("footer.adminPortal")}
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between border-t border-background/15">
              <p className="text-xs text-background/50">
                {t("footer.rights", { year: new Date().getFullYear() })}
              </p>
              <p className="text-xs text-background/50">{t("footer.location")}</p>
              <div className="flex items-center gap-4 text-xs text-background/50">
                <a href="/terms" className="hover:text-amber-300 transition-colors">
                  {t("footer.terms")}
                </a>
                <a href="/privacy" className="hover:text-amber-300 transition-colors">
                  {t("footer.privacy")}
                </a>
                <a href="/contact" className="hover:text-amber-300 transition-colors">
                  {t("footer.contact")}
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </AuthProvider>
  );
}
