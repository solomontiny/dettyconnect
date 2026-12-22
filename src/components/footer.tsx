import { Link } from "@tanstack/react-router";
import { BrandLogo } from "./navigation";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-foreground text-background">
      <div className="dc-container py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-9 border-b border-background/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          <div className="max-w-sm lg:pr-8">
            <Link to="/" className="mb-4 inline-flex items-center" aria-label="DETTYCONNECT Home">
              <BrandLogo className="h-10 md:h-11 brightness-0 invert" />
            </Link>
            <p className="font-display text-xl md:text-2xl font-semibold tracking-tight mb-3">
              {t("hero.title")}
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-background/65 mb-6">
              {t("hero.subtitle")}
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
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.446-10.807c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44s.646-1.44 1.44-1.44c.795 0 1.44.645 1.44 1.44z" />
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

          <nav aria-label={t("footer.explore")}>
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

          <nav aria-label={t("footer.forOrganizers")}>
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

          <nav aria-label={t("footer.account")}>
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
  );
}
