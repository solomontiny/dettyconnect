import { Link, createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Ticket,
  ArrowRight,
  Sparkles,
  Music,
  Star,
  Users,
  Search,
} from "lucide-react";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";
import { motion } from "framer-motion";
import { EventCard, EventCardSkeleton } from "@/components/event-card";
import type { EventItem } from "@/lib/events";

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

function getHomepageArtworkOrder(event: Event) {
  const details = `${event.slug} ${event.name} ${event.venue} ${event.city}`.toLowerCase();
  if (/dj[\s-]*thinez|\btinez\b/.test(details)) return 0;
  if (/hypekid|\bhype\b/.test(details)) return 1;
  if (/circus\s*december|trademark[\s-]*cebu/.test(details)) return 2;
  return 3;
}

function getHomepageArtwork(event: Event) {
  const details = `${event.slug} ${event.name} ${event.venue} ${event.city}`.toLowerCase();
  if (/dj[\s-]*thinez|\btinez\b/.test(details)) return "/images/event-dj-thinez.jpg";
  if (/hypekid|\bhype\b/.test(details)) return "/images/event-hypekid.jpg";
  if (/circus\s*december|trademark[\s-]*cebu/.test(details)) return "/images/event-circus-december.jpg";
  return undefined;
}

function orderHomepageEvents(events: Event[]) {
  return [...events].sort((a, b) => getHomepageArtworkOrder(a) - getHomepageArtworkOrder(b));
}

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
        AND e.is_featured = true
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
        ORDER BY e.starts_at ASC
        LIMIT 8
      `);

      return (result.rows as Array<Record<string, unknown>>).map(normalizeHomepageRow);
    } catch (error) {
      console.error("[getUpcomingEvents] Error:", error);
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

      const categories = result.rows.map((e: Record<string, unknown>) => e['category'] as string);
      if (categories.length > 0) return categories;
    } catch (error) {
      console.error("[getCategories] Error:", error);
      throw error;
    }
    return [];
  });

function HeroSection() {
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
                Lagos, Nigeria · What's on
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-bold tracking-tight text-black leading-[0.95] mb-6"
              suppressHydrationWarning
            >
              Lagos, what's the <span className="text-amber-700">move?</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base md:text-lg text-gray-700 mb-8 leading-8"
            >
              Discover the parties, live experiences and culture shaping the city. Find your people and
              book your next night out.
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
                  Explore Events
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
                  Host an Event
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
            <div className="relative mx-auto max-w-[560px]">
              <div className="absolute -inset-3 border border-amber-700/15" />
              <div className="relative aspect-[16/9] overflow-hidden border border-border bg-white">
                <img
                  src="/images/hero-dettyconnect.png"
                  alt=""
                  className="h-full w-full object-contain animate-wordmark-reveal"
                  width="1365"
                  height="768"
                  fetchPriority="high"
                />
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
    <section className="py-16 md:py-20 bg-white border-t border-gray-100" aria-label="App download">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="relative max-w-6xl mx-auto overflow-hidden border border-border" style={{ aspectRatio: "2048/301" }}>
          <img
            src="/dettyconnect-download-banner.png"
            alt="Download DETTYCONNECT on the App Store and Google Play"
            className="w-full h-full object-contain"
            width="2048"
            height="301"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function CrowdShowcaseSection() {
  const crowdImages = [
    "/images/hero-crowd-01.jpg",
    "/images/hero-crowd-02.jpg",
    "/images/hero-crowd-03.jpg",
  ];

  return (
    <section className="py-16 md:py-20 bg-white" aria-label="Event atmosphere">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black mb-4">
            The city, in motion
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Real moments from Lagos events. Where the crowd becomes the experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {crowdImages.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group relative aspect-[4/5] overflow-hidden border border-border"
            >
              <img
                src={src}
                alt={`Lagos event crowd atmosphere ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="font-display text-lg md:text-xl font-bold">DETTY DECEMBER</p>
                <p className="text-sm text-white/80 mt-1">Lagos, Nigeria</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedEventsSection() {
  const { data: events, isLoading, isError, refetch } = useQuery({
    queryKey: ["homepage-featured-events"],
    queryFn: () => getFeaturedEvents(),
  });

  const featuredEvents = orderHomepageEvents(events ?? []);

  if (!isLoading && !isError && featuredEvents.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-20 bg-gray-50" aria-label="Featured events">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10 md:mb-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-black">Featured Events</h2>
          <Link
            to="/discover"
            search={{ featured: "true" }}
            className="text-sm font-medium text-gray-600 hover:text-black transition-colors flex items-center gap-1"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {isError ? (
          <div className="border border-border bg-secondary/40 py-10 text-center">
            <p className="text-muted-foreground">Featured events are temporarily unavailable.</p>
            <button type="button" onClick={() => void refetch()} className="mt-3 text-sm font-semibold text-amber-700 hover:underline">
              Try again
            </button>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <EventCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} imageUrl={getHomepageArtwork(event)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function UpcomingEventsSection() {
  const { data: events, isLoading, isError, refetch } = useQuery({
    queryKey: ["homepage-upcoming-events"],
    queryFn: () => getUpcomingEvents(),
  });
  const { data: categoriesData } = useQuery({
    queryKey: ["homepage-categories"],
    queryFn: () => getCategories(),
  });

  const upcomingEvents = orderHomepageEvents(events ?? []);
  const categories = categoriesData ?? [];

  return (
    <section className="py-16 md:py-20 bg-white" aria-label="Upcoming events">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 md:mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black">Upcoming events</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border border-gray-300 text-gray-700 hover:border-black hover:bg-gray-50"
            >
              <Link to="/discover">All</Link>
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                asChild
                variant="outline"
                size="sm"
                className="border border-gray-300 text-gray-700 hover:border-black hover:bg-gray-50"
              >
                <Link to="/discover" search={{ category }}>
                  {category}
                </Link>
              </Button>
            ))}
          </div>
        </div>
        {isError ? (
          <div className="border border-border bg-secondary/40 py-10 text-center">
            <p className="text-muted-foreground">Upcoming events are temporarily unavailable.</p>
            <button type="button" onClick={() => void refetch()} className="mt-3 text-sm font-semibold text-amber-700 hover:underline">
              Try again
            </button>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <EventCardSkeleton key={i} />
            ))}
          </div>
        ) : upcomingEvents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} imageUrl={getHomepageArtwork(event)} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-border rounded-sm bg-secondary/40">
            <p className="text-muted-foreground mb-4">
              Events will appear here once they are published.
            </p>
            <Button asChild variant="outline">
              <Link to="/discover">Browse Discover</Link>
            </Button>
          </div>
        )}
        <div className="text-center mt-10 md:mt-12">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="gap-2 border-gray-300 text-gray-700 hover:border-black hover:bg-gray-50"
          >
            <Link to="/discover">
              View All Events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    Music: Music,
    "Food & Drink": Users,
    Technology: Sparkles,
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
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black">Browse by category</h2>
          <p className="text-gray-600 mt-2">Find events that match your vibe</p>
        </div>
        {isError ? (
          <div className="border border-border bg-secondary/40 py-10 text-center">
            <p className="text-muted-foreground">Categories are temporarily unavailable.</p>
          </div>
        ) : liveCategories.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 border-l border-t border-border">
            {liveCategories.map((category) => {
              const Icon = categoryIcons[category] || Sparkles;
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
  return (
    <section className="py-16 md:py-20 bg-white border-t border-gray-100" aria-label="Call to action">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 md:mb-6">
            Ready to Host Your Own Event?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of organizers using DETTYCONNECT to sell tickets, manage attendees, and
            grow their events.
          </p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="gap-2 text-lg px-8 py-4"
          >
            <Link to="/organizer/apply">
              <Users className="h-5 w-5" />
              Become an Organizer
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
      <AdvertisementSection />
      <CrowdShowcaseSection />
      <FeaturedEventsSection />
      <UpcomingEventsSection />
      <CategoriesSection />
      <CTASection />
    </div>
  );
}