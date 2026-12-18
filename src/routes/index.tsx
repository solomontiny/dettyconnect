import { Link, createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Ticket,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Music,
  Star,
  Users,
  Search,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";
import { motion } from "framer-motion";
import {
  formatEventDateLine,
  formatEventPrice,
  matchesEventDateFilter,
  matchesEventPriceFilter,
  type EventDateFilter,
  type EventItem,
  type EventPriceFilter,
} from "@/lib/events";
import { EventCard, EventCardFeatured } from "@/components/event-card";
import { useI18n } from "@/lib/i18n";

type Event = EventItem;

function normalizeHomepageRow(row: Record<string, unknown>): Event {
  const rawTicketTypes = Array.isArray(row["ticket_types"])
    ? (row["ticket_types"] as Array<Record<string, unknown>>)
    : [];
  const startsAt = row["starts_at"];
  const endsAt = row["ends_at"];
  return {
    id: String(row["id"]),
    name: String(row["name"] ?? ""),
    slug: String(row["slug"] ?? ""),
    description: String(row["description"] ?? ""),
    category: String(row["category"] ?? ""),
    banner_url: (row["banner_url"] as string | null) ?? null,
    starts_at: startsAt instanceof Date ? startsAt.toISOString() : String(startsAt ?? ""),
    ends_at:
      endsAt instanceof Date
        ? endsAt.toISOString()
        : typeof endsAt === "string" && endsAt.length > 0
          ? endsAt
          : null,
    venue: String(row["venue"] ?? ""),
    address: String(row["address"] ?? ""),
    city: String(row["city"] ?? ""),
    latitude: (row["latitude"] as string | null) ?? null,
    longitude: (row["longitude"] as string | null) ?? null,
    status: String(row["status"] ?? "published"),
    is_featured: Boolean(row["is_featured"]),
    ticket_types: rawTicketTypes.map((tt) => ({
      id: String(tt["id"]),
      name: String(tt["name"] ?? ""),
      price_ngn: Number(tt["price_ngn"] ?? 0),
      total_quantity: Number(tt["total_quantity"] ?? 0),
    })),
  };
}

function orderHomepageEvents(events: Event[]) {
  return [...events].sort((a, b) => {
    const aFeatured = a.is_featured ? 0 : 1;
    const bFeatured = b.is_featured ? 0 : 1;
    if (aFeatured !== bFeatured) return aFeatured - bFeatured;
    return new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime();
  });
}

function getHomepageArtwork(event: Event) {
  const details = `${event.slug} ${event.name} ${event.venue} ${event.city}`.toLowerCase();
  if (/tongba/.test(details)) return "/images/event-03-tongba-christmas-25-dec-2026.jpg";
  if (/trademark|cebu/.test(details)) return "/images/event-04-trademark-cebu-28-dec.jpg";
  if (/dj[\s-]*thinez|\btinez\b/.test(details)) return "/images/event-02-dj-thinez-24-dec-2026.jpg";
  if (/hypekid|\bhype\b/.test(details)) return "/images/event-01-hype-18-dec-2026.jpg";
  return undefined;
}

export const getUpcomingEvents = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) return [];

    try {
      const result = await db.execute(sql`
        SELECT
          e.*,
          json_agg(
            json_build_object(
              'id', tt.id,
              'name', tt.name,
              'price_ngn', tt.price_ngn,
              'total_quantity', tt.total_quantity
            )
          ) FILTER (WHERE tt.id IS NOT NULL) AS ticket_types
        FROM events e
        LEFT JOIN ticket_types tt ON tt.event_id = e.id
        WHERE e.status = 'published'
        AND e.starts_at >= NOW()
        GROUP BY e.id
        ORDER BY e.is_featured DESC, e.starts_at ASC
        LIMIT 8
      `);

      return (result.rows as Array<Record<string, unknown>>).map(normalizeHomepageRow);
    } catch (error) {
      console.error("[getUpcomingEvents] Error:", error);
      throw error;
    }
  });

export const getFeaturedEvents = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) return [];

    try {
      const result = await db.execute(sql`
        SELECT
          e.*,
          json_agg(
            json_build_object(
              'id', tt.id,
              'name', tt.name,
              'price_ngn', tt.price_ngn,
              'total_quantity', tt.total_quantity
            )
          ) FILTER (WHERE tt.id IS NOT NULL) AS ticket_types
        FROM events e
        LEFT JOIN ticket_types tt ON tt.event_id = e.id
        WHERE e.status = 'published'
        AND e.starts_at >= NOW()
        GROUP BY e.id
        ORDER BY e.starts_at ASC
        LIMIT 6
      `);

      return (result.rows as Array<Record<string, unknown>>).map(normalizeHomepageRow);
    } catch (error) {
      console.error("[getFeaturedEvents] Error:", error);
      throw error;
    }
  });

export const getCategories = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) return [];

    try {
      const result = await db.execute(sql`
        SELECT DISTINCT category
        FROM events
        WHERE status = 'published'
        AND starts_at >= NOW()
        AND category IS NOT NULL
        AND category <> ''
      `);

      const categories = result.rows.map((e: Record<string, unknown>) => e["category"] as string);
      if (categories.length > 0) return categories;
    } catch (error) {
      console.error("[getCategories] Error:", error);
      throw error;
    }
    return [];
  });

function HeroSection() {
  const { t, formatPrice } = useI18n();
  const [shouldPlayHero, setShouldPlayHero] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlaybackPreference = () => setShouldPlayHero(!motionPreference.matches);

    updatePlaybackPreference();
    motionPreference.addEventListener("change", updatePlaybackPreference);
    return () => motionPreference.removeEventListener("change", updatePlaybackPreference);
  }, []);

  return (
    <section className="relative overflow-hidden bg-white" aria-label="Hero">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center min-h-[72vh] lg:min-h-[76vh] py-16 lg:py-20">
          <div className="lg:pl-8 lg:pr-4 flex flex-col justify-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                <span className="h-px w-8 bg-amber-600" />
                {t("hero.title").split("?")[0]} · What's on
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-bold tracking-tight text-black leading-[0.95] mb-6"
              suppressHydrationWarning
            >
              {t("hero.title")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base md:text-lg text-gray-700 mb-8 leading-8"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto gap-3 bg-black text-white hover:bg-amber-700 transition-colors duration-300"
              >
                <Link to="/discover">
                  <Search className="h-5 w-5" />
                  {t("hero.cta")}
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto gap-3 border-gray-300 text-black transition-colors duration-300 hover:border-amber-700 hover:bg-amber-50 hover:text-amber-900"
              >
                <Link to="/organizer/apply">
                  <Ticket className="h-5 w-5" />
                  {t("hero.secondaryCta")}
                </Link>
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:pl-4 lg:pr-8"
            aria-hidden="true"
          >
            <div className="relative mx-auto max-w-[680px]">
              <div className="absolute -inset-3 border border-amber-700/15" />
              <div className="relative aspect-[16/9] overflow-hidden border border-border bg-white">
                {shouldPlayHero ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    poster="/images/detty-december-stage.png"
                    className="h-full w-full object-contain"
                    width="1365"
                    height="768"
                  >
                    <source src="/videos/dettyconnect-hero.mp4" type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src="/images/detty-december-stage.png"
                    alt=""
                    className="h-full w-full object-contain"
                    width="1365"
                    height="768"
                    fetchPriority="high"
                  />
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AdvertisementSection() {
  return (
    <section className="border-y border-border/70 bg-white py-8 md:py-12" aria-label="App download">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-[1360px] overflow-hidden border border-border/70 bg-white">
          <img
            src="/dettyconnect-download-banner.png"
            alt="Download DETTYCONNECT on the App Store and Google Play"
            className="h-auto w-full object-contain"
            width="2048"
            height="301"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function EventPosterCarousel() {
  const {
    data: featuredEvents,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["homepage-featured-events"],
    queryFn: () => getFeaturedEvents(),
  });

  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.querySelector<HTMLElement>("[data-poster-card]");
    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 20;
    carousel.scrollBy({
      left: direction * ((firstCard?.offsetWidth ?? carousel.clientWidth) + gap),
      behavior: "smooth",
    });
  };

  if (isLoading) {
    return (
      <section className="bg-white py-12 md:py-16" aria-label="Event posters">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
                On the calendar
              </p>
              <h2 className="font-display text-3xl font-bold text-black md:text-4xl">
                Events to explore
              </h2>
            </div>
          </div>
          <div
            className="dc-carousel-track flex gap-5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory touch-pan-x pb-2"
            aria-hidden="true"
          >
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="group relative aspect-[3/4] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-secondary animate-pulse sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] 2xl:w-[calc((100%-3.75rem)/4)]"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const eventsToShow = featuredEvents?.length ? featuredEvents : [];

  if (isError || !eventsToShow.length) {
    return (
      <section className="bg-white py-12 md:py-16" aria-label="Featured events">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
                  On the calendar
                </p>
                <h2 className="font-display text-3xl font-bold text-black md:text-4xl">
                  Events to explore
                </h2>
              </div>
            </div>
            <div className="hidden shrink-0 gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous event posters"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-amber-700 hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Next event posters"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-amber-700 hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div
            className="dc-carousel-track flex gap-5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory touch-pan-x pb-2"
            aria-roledescription="carousel"
            aria-label="Featured event posters"
          >
            <div
              className="group relative aspect-[3/4] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-amber-600/20 to-amber-800/20 transition-transform duration-300 hover:-translate-y-1 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] 2xl:w-[calc((100%-3.75rem)/4)]"
              data-poster-card
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <Ticket className="h-16 w-16 text-amber-700/50" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white md:p-5">
                <h3 className="font-display text-xl font-bold leading-tight md:text-2xl">
                  No featured events yet
                </h3>
                <p className="mt-1 text-sm text-white/85">Check back soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-12 md:py-16" aria-label="Featured events">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
                On the calendar
              </p>
              <h2 className="font-display text-3xl font-bold text-black md:text-4xl">
                Events to explore
              </h2>
            </div>
            <div className="hidden shrink-0 gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous event posters"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-amber-700 hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Next event posters"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-amber-700 hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div
            ref={carouselRef}
            className="dc-carousel-track flex gap-5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory touch-pan-x pb-2"
            aria-roledescription="carousel"
            aria-label="Featured event posters"
          >
            {eventsToShow.map((event) => (
              <EventCardFeatured
                key={event.id}
                event={event}
                priority
                imageUrl={getHomepageArtwork(event)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DiscoverySection() {
  const { t } = useI18n();
  const {
    data: events,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["homepage-upcoming-events"],
    queryFn: () => getUpcomingEvents(),
  });
  const [priceFilter, setPriceFilter] = useState<EventPriceFilter>("any");
  const [dateFilter, setDateFilter] = useState<EventDateFilter>("any");
  const upcomingEvents = orderHomepageEvents(events ?? []);
  const filteredEvents = upcomingEvents.filter(
    (event) =>
      matchesEventPriceFilter(event.ticket_types, priceFilter) &&
      matchesEventDateFilter(event.starts_at, dateFilter),
  );

  return (
    <section
      id="popular-events"
      className="scroll-mt-24 bg-white py-14 md:py-20"
      aria-label="Popular events"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
              {t("discover.subtitle")}
            </p>
            <h2 className="font-display text-3xl font-bold text-black md:text-4xl">
              {t("discover.title")}
            </h2>
          </div>
          <Link
            to="/discover"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-foreground transition-colors hover:text-amber-800"
          >
            See All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mb-8 flex flex-wrap items-center gap-3" aria-label="Filter events">
          <button
            type="button"
            onClick={() => {
              setPriceFilter("any");
              setDateFilter("any");
            }}
            aria-pressed={priceFilter === "any" && dateFilter === "any"}
            className={`min-h-11 border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              priceFilter === "any" && dateFilter === "any"
                ? "border-black bg-black text-white"
                : "border-border bg-white text-foreground hover:border-amber-700"
            }`}
          >
            All Events
          </button>
          <label className="sr-only" htmlFor="homepage-price-filter">
            Filter by price
          </label>
          <select
            id="homepage-price-filter"
            value={priceFilter}
            onChange={(event) => setPriceFilter(event.target.value as EventPriceFilter)}
            className="min-h-11 min-w-32 border border-border bg-white px-4 text-sm font-medium text-foreground hover:border-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="any">Price: Any</option>
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </select>
          <label className="sr-only" htmlFor="homepage-date-filter">
            Filter by date
          </label>
          <select
            id="homepage-date-filter"
            value={dateFilter}
            onChange={(event) => setDateFilter(event.target.value as EventDateFilter)}
            className="min-h-11 min-w-36 border border-border bg-white px-4 text-sm font-medium text-foreground hover:border-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="any">Date: Any</option>
            <option value="today">Today</option>
            <option value="tomorrow">Tomorrow</option>
            <option value="weekend">This weekend</option>
            <option value="month">This month</option>
          </select>
        </div>
        {isError ? (
          <div className="border border-border bg-secondary/40 py-10 text-center">
            <p className="text-muted-foreground">{t("discover.noEventsFound")}</p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="mt-3 text-sm font-semibold text-amber-700 hover:underline"
            >
              {t("common.retry")}
            </button>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="grid min-h-64 grid-cols-[1fr_32%] border border-border/70">
                <div className="animate-pulse bg-secondary/40" />
                <div className="animate-pulse bg-secondary" />
              </div>
            ))}
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                variant="compact"
                imageUrl={getHomepageArtwork(event)}
              />
            ))}
          </div>
        ) : upcomingEvents.length > 0 ? (
          <div className="border border-border bg-secondary/40 py-10 text-center">
            <p className="text-muted-foreground">{t("discover.noEventsFound")}</p>
            <button
              type="button"
              onClick={() => {
                setPriceFilter("any");
                setDateFilter("any");
              }}
              className="mt-3 text-sm font-semibold text-amber-800 hover:underline"
            >
              {t("discover.clearFilters")}
            </button>
          </div>
        ) : (
          <div className="border border-border bg-secondary/40 py-12 text-center">
            <p className="text-muted-foreground mb-4">
              No published events yet. Check back soon to discover what's on.
            </p>
            <Button asChild variant="outline">
              <Link to="/discover">{t("discover.allEvents")}</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

function CategoriesSection() {
  const { t } = useI18n();
  const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    Music: Music,
    "Food & Drink": Users,
    Technology: Star,
    Arts: Star,
    Sports: Users,
    Business: Users,
    Networking: Users,
    Festival: Music,
  };

  const { data: categories, isError } = useQuery({
    queryKey: ["homepage-categories"],
    queryFn: () => getCategories(),
  });

  const liveCategories = categories ?? [];

  return (
    <section className="py-16 md:py-20 bg-gray-50" aria-label="Event categories">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black">
            {t("discover.categories")}
          </h2>
          <p className="text-gray-600 mt-2">Find events that match your vibe</p>
        </div>
        {isError ? (
          <div className="border border-border bg-secondary/40 py-10 text-center">
            <p className="text-muted-foreground">Categories are temporarily unavailable.</p>
          </div>
        ) : liveCategories.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 border-l border-t border-border">
            {liveCategories.map((category) => {
              const Icon = categoryIcons[category] || Star;
              return (
                <Link
                  key={category}
                  to={`/discover?category=${encodeURIComponent(category)}` as `/discover`}
                  className="group flex min-h-32 items-center justify-between border-b border-r border-border p-5 transition-colors hover:bg-secondary md:min-h-40 md:p-7"
                >
                  <h3 className="font-display text-xl font-semibold text-foreground transition-colors group-hover:text-amber-700 md:text-2xl">
                    {category}
                  </h3>
                  <Icon className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amber-700" />
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="border border-border bg-secondary/40 py-10 text-center">
            <p className="text-muted-foreground">Categories will appear as events are published.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function CTASection() {
  const { t } = useI18n();
  return (
    <section
      className="py-16 md:py-20 bg-white border-t border-gray-100"
      aria-label="Call to action"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 md:mb-6">
            Ready to Host Your Own Event?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of organizers using DETTYCONNECT to sell tickets, manage attendees, and
            grow their events.
          </p>
          <Button asChild size="lg" variant="secondary" className="gap-2 text-lg px-8 py-4">
            <Link to="/organizer/apply">
              <Users className="h-5 w-5" />
              {t("nav.hostEvent")}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="flex flex-col bg-white">
      <HeroSection />
      <EventPosterCarousel />
      <AdvertisementSection />
      <DiscoverySection />
      <CategoriesSection />
      <CTASection />
    </div>
  );
}
