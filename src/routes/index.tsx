import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  MapPin,
  RefreshCw,
  Search,
  Ticket,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { EventCard, EventCardSkeleton } from "@/components/event-card";
import {
  DEMO_CATEGORIES,
  DEMO_VENUES,
  formatEventDateLine,
  formatEventPrice,
  type EventItem,
  type VenueSummary,
} from "@/lib/events";

export const getFeaturedEvents = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const { data, error } = await supabase
      .from("events")
      .select(
        `
        *,
        ticket_types (id, name, price_ngn, total_quantity)
      `,
      )
      .eq("status", "published")
      .eq("is_featured", true)
      .gte("starts_at", new Date().toISOString())
      .order("starts_at", { ascending: true })
      .limit(6);

    if (error) throw error;
    return data as EventItem[];
  });

export const getUpcomingEvents = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const { data, error } = await supabase
      .from("events")
      .select(
        `
        *,
        ticket_types (id, name, price_ngn, total_quantity)
      `,
      )
      .eq("status", "published")
      .gte("starts_at", new Date().toISOString())
      .order("starts_at", { ascending: true })
      .limit(8);

    if (error) throw error;
    return data as EventItem[];
  });

export const getCategories = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const { data, error } = await supabase
      .from("events")
      .select("category")
      .eq("status", "published")
      .gte("starts_at", new Date().toISOString());

    if (error) throw error;

    const categories = [...new Set(data.map((e) => e.category))];
    return categories;
  });

const CATEGORY_TAGLINES: Record<string, string> = {
  Music: "Live Afrobeats, DJ sets & intimate gigs",
  Festival: "Multi-stage weekends & Detty December flagships",
  Technology: "Builder summits, demos & founder talks",
  "Food & Drink": "Rooftop sundowners, tastings & pop-ups",
  Business: "Executive mixers & industry roundtables",
  Networking: "Creative communities & city socials",
  Arts: "Galleries, theatre & cultural showcases",
  Sports: "Watch parties, tournaments & fitness runs",
};

function HeroSection({
  spotlightEvent,
  isLoading,
}: {
  spotlightEvent: EventItem | undefined;
  isLoading: boolean;
}) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate({
      to: "/discover",
      search: trimmed ? { q: trimmed } : {},
    });
  };

  return (
    <section className="border-b border-border bg-background pt-8 pb-12 md:pt-12 md:pb-16">
      <div className="dc-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 dc-animate-in">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Lagos · Live Music, Culture &amp; Experiences
            </p>
            <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-extrabold leading-[0.94] tracking-tight text-foreground">
              Lagos, What&apos;s the Move?
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
              Discover curated concerts, rooftop sundowners, festivals, and tech gatherings across
              Lagos—with transparent Naira pricing and instant QR tickets.
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-7 flex w-full max-w-lg items-center border border-input bg-background rounded-sm p-1 transition-colors focus-within:border-foreground"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search artists, events, or Victoria Island venues..."
                aria-label="Search events"
                className="h-10 w-full bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                className="dc-interactive h-10 shrink-0 cursor-pointer rounded-xs bg-foreground px-5 text-sm font-medium text-background hover:bg-foreground/90"
              >
                Search
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/discover"
                className="dc-interactive inline-flex h-11 items-center gap-2 rounded-sm bg-foreground px-6 text-sm font-medium text-background hover:bg-foreground/90"
              >
                Explore All Events
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/organizer/apply"
                className="dc-interactive inline-flex h-11 items-center gap-2 rounded-sm border border-border bg-background px-6 text-sm font-medium text-foreground hover:bg-secondary"
              >
                Host an Event
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 dc-animate-in">
            {isLoading ? (
              <div>
                <div className="aspect-[16/10] w-full animate-pulse rounded-sm bg-secondary" />
                <div className="mt-4 space-y-2 border-b border-border pb-4">
                  <div className="h-3.5 w-48 animate-pulse rounded-xs bg-secondary" />
                  <div className="h-8 w-3/4 animate-pulse rounded-xs bg-secondary" />
                </div>
              </div>
            ) : spotlightEvent ? (
              <Link
                to="/events/$slug"
                params={{ slug: spotlightEvent.slug }}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 rounded-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-secondary">
                  {spotlightEvent.banner_url ? (
                    <img
                      src={spotlightEvent.banner_url}
                      alt={spotlightEvent.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-foreground p-8 text-background">
                      <span className="font-display text-3xl">{spotlightEvent.name}</span>
                    </div>
                  )}
                  <span className="absolute left-3.5 top-3.5 bg-background/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground backdrop-blur-xs">
                    Featured Spotlight
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {formatEventDateLine(spotlightEvent.starts_at, spotlightEvent.ends_at)} ·{" "}
                      {spotlightEvent.venue}
                    </p>
                    <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:underline decoration-1 underline-offset-4">
                      {spotlightEvent.name}
                    </h2>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground">
                    {formatEventPrice(spotlightEvent.ticket_types)}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ) : (
              <div className="block">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-secondary">
                  <img
                    src="/images/afrobeats-festival.png"
                    alt="Live concert atmosphere in Lagos"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3.5 top-3.5 bg-background/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground backdrop-blur-xs">
                    Lagos Live Culture
                  </span>
                </div>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Victoria Island · Lekki · Ikoyi · Yaba
                    </p>
                    <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                      Your Night in Lagos Starts Here
                    </h2>
                  </div>
                  <Link
                    to="/discover"
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground hover:underline underline-offset-4"
                  >
                    Browse calendar
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function LiveEventsUnavailable({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="mt-8 rounded-sm border border-border bg-secondary/35 px-6 py-12 text-center">
      <AlertCircle className="mx-auto mb-3 h-9 w-9 text-muted-foreground" aria-hidden="true" />
      <h3 className="font-display text-2xl font-bold text-foreground">
        Live events are temporarily unavailable
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        We couldn&apos;t reach the live event schedule right now. Please try refreshing in a moment.
      </p>
      <Button type="button" variant="outline" onClick={onRetry} className="mt-5 gap-2">
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        Retry
      </Button>
    </div>
  );
}

function NoUpcomingEventsState() {
  return (
    <div className="mt-8 rounded-sm border border-border bg-secondary/35 px-6 py-12 text-center">
      <Ticket className="mx-auto mb-3 h-9 w-9 text-muted-foreground/70" aria-hidden="true" />
      <h3 className="font-display text-2xl font-bold text-foreground">
        No upcoming events published yet
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        New concerts, rooftop sessions, and conferences in Lagos are added as organizers publish
        their schedules.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link to="/discover">
          <Button variant="outline">Browse Discover</Button>
        </Link>
        <Link to="/organizer/apply">
          <Button>Host an Event</Button>
        </Link>
      </div>
    </div>
  );
}

function CuratedEventsSection({
  events,
  isLoading,
  isError,
  onRetry,
}: {
  events: EventItem[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const availableCategories = [
    "All",
    ...Array.from(new Set(events.map((event) => event.category))),
  ];

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((event) => event.category === selectedCategory);

  return (
    <section className="py-14 md:py-20" aria-label="Curated events in Lagos">
      <div className="dc-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Handpicked Lineup
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Curated in Lagos
            </h2>
          </div>

          <Link
            to="/discover"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline underline-offset-4"
          >
            View all events
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {events.length > 0 && (
          <div
            className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Filter curated events by category"
          >
            {availableCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "dc-interactive shrink-0 cursor-pointer rounded-sm border px-3.5 py-1.5 text-xs font-medium",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {isLoading ? (
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <EventCardSkeleton key={i} />
            ))}
          </div>
        ) : isError ? (
          <LiveEventsUnavailable onRetry={onRetry} />
        ) : filteredEvents.length === 0 ? (
          <NoUpcomingEventsState />
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} className="dc-fade-in" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function SoonestEventsSection({ events }: { events: EventItem[] }) {
  if (events.length === 0) return null;

  const soonest = [...events]
    .sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime())
    .slice(0, 3);

  return (
    <section
      className="border-y border-border bg-secondary/45 py-14 md:py-20"
      aria-label="Coming up next"
    >
      <div className="dc-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full bg-foreground"
                aria-hidden="true"
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                On the Calendar
              </p>
            </div>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Happening Next
            </h2>
          </div>

          <Link
            to="/discover"
            search={{ city: "Lagos" }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline underline-offset-4"
          >
            See full schedule
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3">
          {soonest.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection({ categories }: { categories: string[] }) {
  return (
    <section className="py-14 md:py-20" aria-label="Browse by category">
      <div className="dc-container">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Explore by Scene
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Browse Categories
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Filter the Lagos calendar by what you&apos;re in the mood for.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category}
              to="/discover"
              search={{ category }}
              className="group dc-interactive flex flex-col justify-between rounded-sm border border-border bg-background p-5 hover:border-foreground hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  {category}
                </h3>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {CATEGORY_TAGLINES[category] ?? "Curated experiences across Lagos"}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function VenueCard({ venue }: { venue: VenueSummary }) {
  return (
    <Link
      to="/discover"
      search={{ q: venue.name }}
      className="group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 rounded-sm"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-secondary">
        {venue.image ? (
          <img
            src={venue.image}
            alt={venue.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-foreground p-5 text-background">
            <Building2 className="h-5 w-5 text-background/60" aria-hidden="true" />
            <span className="font-display text-2xl font-bold tracking-tight">{venue.name}</span>
          </div>
        )}
      </div>

      <div className="pt-3.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold tracking-tight text-foreground group-hover:underline decoration-1 underline-offset-4">
            {venue.name}
          </h3>
          <span className="shrink-0 text-xs font-medium text-muted-foreground">{venue.city}</span>
        </div>

        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground truncate">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{venue.address}</span>
        </p>

        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Up to {venue.capacity.toLocaleString()} capacity</span>
        </p>
      </div>
    </Link>
  );
}

function PopularVenuesSection() {
  return (
    <section
      className="border-t border-border bg-secondary/35 py-14 md:py-20"
      aria-label="Popular Lagos venues"
    >
      <div className="dc-container">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Iconic Spaces
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Popular Lagos Venues
            </h2>
          </div>
          <Link
            to="/discover"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline underline-offset-4"
          >
            Explore all venues
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {DEMO_VENUES.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OrganizerCTASection() {
  return (
    <section className="py-14 md:py-20" aria-label="Host your event">
      <div className="dc-container">
        <div className="flex flex-col justify-between gap-8 rounded-sm bg-foreground px-6 py-12 text-background sm:px-10 md:flex-row md:items-center md:px-14 md:py-16">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-background/65">
              For Organizers &amp; Promoters
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[0.98] tracking-tight text-background">
              Ready to Host Your Own Event in Lagos?
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-background/75">
              Sell tickets in Naira, track inventory in real time, and run fast QR door check-in
              with DETTYCONNECT.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              to="/organizer/apply"
              className="dc-interactive inline-flex h-11 items-center gap-2 rounded-sm bg-background px-6 text-sm font-semibold text-foreground hover:bg-background/90"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Become an Organizer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DETTYCONNECT | Lagos Events & Experiences" },
      {
        name: "description",
        content: "Find concerts, festivals, parties, and experiences in Lagos with DETTYCONNECT.",
      },
      { property: "og:title", content: "DETTYCONNECT | Lagos Events & Experiences" },
      {
        property: "og:description",
        content: "Find concerts, festivals, parties, and experiences in Lagos with DETTYCONNECT.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const {
    data: upcomingData,
    isLoading: upcomingLoading,
    isError: upcomingError,
    refetch: refetchUpcoming,
  } = useQuery({
    queryKey: ["homepage-upcoming-events"],
    queryFn: () => getUpcomingEvents(),
    retry: 1,
  });

  const { data: featuredData } = useQuery({
    queryKey: ["homepage-featured-events"],
    queryFn: () => getFeaturedEvents(),
    retry: 1,
  });

  const { data: liveCategories } = useQuery({
    queryKey: ["homepage-categories"],
    queryFn: () => getCategories(),
    retry: 1,
  });

  const events = upcomingData ?? [];
  const spotlightEvent =
    featuredData?.[0] ?? events.find((event) => event.is_featured) ?? events[0];
  const categories =
    liveCategories && liveCategories.length > 0 ? liveCategories : [...DEMO_CATEGORIES];

  return (
    <div className="flex flex-col">
      <HeroSection spotlightEvent={spotlightEvent} isLoading={upcomingLoading} />
      <CuratedEventsSection
        events={events}
        isLoading={upcomingLoading}
        isError={upcomingError}
        onRetry={() => void refetchUpcoming()}
      />
      <SoonestEventsSection events={events} />
      <CategoriesSection categories={categories} />
      <PopularVenuesSection />
      <OrganizerCTASection />
    </div>
  );
}
