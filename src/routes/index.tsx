import { Link, createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  MapPin,
  Ticket,
  ArrowRight,
  Sparkles,
  Music,
  Star,
  Users,
  Search,
  MapPin as MapPinIcon,
  Crown,
  Building2,
  Flame,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";

interface Event {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  banner_url: string | null;
  starts_at: string;
  ends_at: string | null;
  venue: string;
  address: string;
  city: string;
  status: string;
  is_featured: boolean;
  ticket_types: Array<{
    id: string;
    name: string;
    price_ngn: number;
    total_quantity: number;
  }>;
}

const DEMO_EVENTS: Event[] = [
  {
    id: "demo-1",
    name: "DETTY DECEMBER FEST — HYPE",
    slug: "detty-december-fest-hype",
    description:
      "The biggest Detty December festival experience. HYPE edition brings you the hottest Afrobeats artists, surprise guests, and non-stop energy. Lagos' premier December festival.",
    category: "Festival",
    banner_url: "/images/event-01-hype-18-dec-2026.jpg",
    starts_at: "2026-12-18T20:00:00.000Z",
    ends_at: "2026-12-18T23:59:00.000Z",
    venue: "Eko Convention Center",
    address: "Plot 1415, Adetokunbo Ademola St, Victoria Island",
    city: "Lagos",
    status: "published",
    is_featured: true,
    ticket_types: [
      { id: "t1", name: "Early Bird", price_ngn: 25000, total_quantity: 100 },
      { id: "t2", name: "Regular", price_ngn: 35000, total_quantity: 200 },
      { id: "t3", name: "VIP", price_ngn: 75000, total_quantity: 50 },
    ],
  },
  {
    id: "demo-2",
    name: "DETTY DECEMBER FEST — DJ THINEZ",
    slug: "detty-december-fest-dj-thinez",
    description:
      "DJ Thinez takes over the decks for an unforgettable Detty December night. Expect the best of Amapiano, Afrobeats, and Afro-house until sunrise.",
    category: "Music",
    banner_url: "/images/event-02-dj-thinez-24-dec-2026.jpg",
    starts_at: "2026-12-24T22:00:00.000Z",
    ends_at: "2026-12-25T06:00:00.000Z",
    venue: "Lagos Oriental Hotel",
    address: "3 Lekki Rd, Lekki Phase 1",
    city: "Lagos",
    status: "published",
    is_featured: true,
    ticket_types: [
      { id: "t4", name: "General", price_ngn: 15000, total_quantity: 300 },
      { id: "t5", name: "Premium", price_ngn: 30000, total_quantity: 100 },
    ],
  },
  {
    id: "demo-3",
    name: "TONGBA CHRISTMAS — The Ultimate Christmas Owambé",
    slug: "tongba-christmas-owambe",
    description:
      "The ultimate Christmas Owambé experience. Premium food, drinks, live bands, and the best Christmas vibes in Lagos. Celebrate in style at Detty December Village.",
    category: "Festival",
    banner_url: "/images/event-03-tongba-christmas-25-dec-2026.jpg",
    starts_at: "2026-12-25T14:00:00.000Z",
    ends_at: "2026-12-25T23:59:00.000Z",
    venue: "Detty December Village",
    address: "Lagos, Nigeria",
    city: "Lagos",
    status: "published",
    is_featured: true,
    ticket_types: [
      { id: "t6", name: "Standard", price_ngn: 20000, total_quantity: 150 },
      { id: "t7", name: "Couples", price_ngn: 35000, total_quantity: 50 },
    ],
  },
  {
    id: "demo-4",
    name: "DECEMBER at Trademark Cebu",
    slug: "december-trademark-cebu",
    description:
      "Special December event at Trademark Cebu. Premium nightlife experience in Cebu. Location verified: Cebu, Philippines — not Lagos.",
    category: "Music",
    banner_url: "/images/event-04-trademark-cebu-28-dec.jpg",
    starts_at: "2026-12-28T22:00:00.000Z",
    ends_at: "2026-12-29T05:00:00.000Z",
    venue: "Trademark Cebu",
    address: "Cebu, Philippines",
    city: "Cebu",
    status: "published",
    is_featured: false,
    ticket_types: [
      { id: "t8", name: "Entry", price_ngn: 10000, total_quantity: 100 },
    ],
  },
  {
    id: "demo-5",
    name: "Lagos Detty December Campaign",
    slug: "lagos-detty-december-campaign",
    description:
      "The official Lagos Detty December season campaign running December 18-30. Multiple venues, non-stop events, and the ultimate Lagos December experience.",
    category: "Festival",
    banner_url: "/images/event-05-lagos-dec-18-to-30-2026.jpg",
    starts_at: "2026-12-18T00:00:00.000Z",
    ends_at: "2026-12-30T23:59:00.000Z",
    venue: "Multiple venues across Lagos",
    address: "Lagos, Nigeria",
    city: "Lagos",
    status: "published",
    is_featured: false,
    ticket_types: [{ id: "t9", name: "Season Pass", price_ngn: 50000, total_quantity: 50 }],
  },
  {
    id: "demo-6",
    name: "Startup Founders Mixer",
    slug: "startup-founders-mixer",
    description:
      "Connect with fellow founders, investors, and mentors in Lagos' growing startup ecosystem. Pitch practice and expert panels included.",
    category: "Business",
    banner_url: null,
    starts_at: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    ends_at: null,
    venue: "CcHub",
    address: "294 Herbert Macaulay Way, Yaba",
    city: "Lagos",
    status: "published",
    is_featured: false,
    ticket_types: [{ id: "t10", name: "Free Entry", price_ngn: 0, total_quantity: 80 }],
  },
];

const DEMO_CATEGORIES = [
  "Music",
  "Festival",
  "Technology",
  "Food & Drink",
  "Business",
  "Networking",
  "Arts",
  "Sports",
];

export const getFeaturedEvents = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) return DEMO_EVENTS.filter((e) => e.is_featured);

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

      if (result.rows.length > 0) {
        return result.rows as unknown as Event[];
      }
    } catch (error) {
      console.error("[getFeaturedEvents] Error:", error);
    }
    return DEMO_EVENTS.filter((e) => e.is_featured);
  });

export const getUpcomingEvents = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) return DEMO_EVENTS;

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

      if (result.rows.length > 0) {
        return result.rows as unknown as Event[];
      }
    } catch (error) {
      console.error("[getUpcomingEvents] Error:", error);
    }
    return DEMO_EVENTS;
  });

export const getCategories = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) return DEMO_CATEGORIES;

    try {
      const result = await db.execute(sql`
        SELECT DISTINCT category
        FROM events
        WHERE status = 'published'
        AND starts_at >= NOW()
      `);

      const categories = result.rows.map((e: Record<string, unknown>) => e['category'] as string);
      if (categories.length > 0) return categories;
    } catch (error) {
      console.error("[getCategories] Error:", error);
    }
    return DEMO_CATEGORIES;
  });

function EventCard({ event }: { event: Event }) {
  const minPrice =
    event.ticket_types.length > 0 ? Math.min(...event.ticket_types.map((t) => t.price_ngn)) : 0;

  const hasPaidTickets = event.ticket_types.some((t) => t.price_ngn > 0);

  return (
    <Link to="/events/$slug" params={{ slug: event.slug }} className="group block">
      <Card className="h-full overflow-hidden transition-all hover:shadow-lg">
        <div className="relative aspect-video overflow-hidden bg-muted">
          {event.banner_url ? (
            <img
              src={event.banner_url}
              alt={event.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
              <Sparkles className="h-12 w-12 text-muted-foreground" />
            </div>
          )}
          <div className="absolute top-2 left-2 flex gap-1">
            <Badge className="bg-primary/90 text-primary-foreground">{event.category}</Badge>
            {event.is_featured && (
              <Badge className="bg-amber-500 text-amber-500-foreground flex items-center gap-1">
                <Star className="h-3 w-3" /> Featured
              </Badge>
            )}
          </div>
          {hasPaidTickets && (
            <div className="absolute bottom-2 right-2 bg-background/90 backdrop-blur px-2 py-1 rounded-full text-xs font-medium">
              From ₦{minPrice.toLocaleString()}
            </div>
          )}
        </div>
        <CardHeader className="p-4 pb-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Calendar className="h-3.5 w-3.5" />
            <span>{format(new Date(event.starts_at), "EEE, MMM d, yyyy")}</span>
            {event.ends_at && (
              <>
                <span>–</span>
                <span>{format(new Date(event.ends_at), "MMM d")}</span>
              </>
            )}
          </div>
          <CardTitle className="text-lg font-semibold line-clamp-1 group-hover:text-primary transition-colors">
            {event.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{event.description}</p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            <span className="truncate">
              {event.venue}, {event.city}
            </span>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <span className="text-sm font-medium text-primary">
            {hasPaidTickets ? `From ₦${minPrice.toLocaleString()}` : "Free"}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="group-hover:bg-primary group-hover:text-primary-foreground"
            onClick={() => (window.location.href = `/events/${event.slug}`)}
          >
            View Details
            <ArrowRight className="ml-1 h-3.5 w-3.5" />
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}

function HeroSection() {
  const heroImages = [
    "/images/hero-crowd-01.jpg",
    "/images/hero-crowd-02.jpg",
    "/images/hero-crowd-03.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Preload all images
  useEffect(() => {
    heroImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    setIsLoaded(true);
  }, []);

  // Auto-rotate every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Ken Burns effect: subtle zoom and pan
  const getKenBurnsStyle = (index: number) => {
    const zoom = 1.08;
    const panX = (index % 3) * 2 - 2; // -2%, 0%, 2%
    const panY = Math.floor(index / 3) * 2 - 1; // -1%, 1%
    return {
      transform: `scale(${zoom}) translate(${panX}%, ${panY}%)`,
      transformOrigin: "center center",
    };
  };

  // Mount check for SSR hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="relative overflow-hidden py-24 md:py-36 lg:py-44" aria-label="Hero">
        <div className="absolute inset-0 -z-20 bg-black/70" aria-hidden="true" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white mb-8 leading-[1.05]">
              Lagos, What&apos;s the Move?
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Discover the hottest events in Lagos. From Afrobeats concerts to tech
              conferences, food festivals to networking mixers — your next unforgettable
              experience starts here.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button size="lg" className="w-full sm:w-auto gap-3 text-lg px-10 py-4 shadow-lg" onClick={() => (window.location.href = "/discover")}>
                <Search className="h-5 w-5" /> Explore Events
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto gap-3 text-lg px-10 py-4 border-2 border-white/30 text-white" onClick={() => (window.location.href = "/organizer/apply")}>
                <Ticket className="h-5 w-5" /> Host an Event
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden py-24 md:py-36 lg:py-44" aria-label="Hero">
      {/* Rotating hero background with crossfade and Ken Burns */}
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, ...getKenBurnsStyle(currentIndex) }}
            animate={{ opacity: 1, ...getKenBurnsStyle(currentIndex) }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] },
              transform: { duration: 8, ease: "linear" },
            }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${heroImages[currentIndex]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
            role="img"
            aria-label={`Event background ${currentIndex + 1} of ${heroImages.length}`}
          />
        </AnimatePresence>
      </div>

      {/* Premium dark gradient overlay for readability */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/75 via-black/55 to-black/80"
        aria-hidden="true"
      />

      {/* Subtle vignette for depth */}
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]"
        aria-hidden="true"
      />

      {/* Subtle accent glows */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Animated brand badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-8"
          >
            <Badge className="inline-flex items-center gap-2 bg-black/60 backdrop-blur-sm text-white border-white/20 px-4 py-2 text-sm font-medium">
              <motion.span
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-4 w-4"
              >
                <Sparkles className="h-4 w-4 text-amber-400" />
              </motion.span>
              <span>Now serving Lagos & beyond</span>
            </Badge>
          </motion.div>

          {/* Main headline with premium typography */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white mb-8 leading-[1.05]"
          >
            Lagos, What&apos;s the{" "}
            <span className="relative text-amber-400">
              <span className="relative z-10">Move</span>
              <span
                className="absolute bottom-2 left-0 right-0 h-3 bg-amber-400/30 -z-10"
                aria-hidden="true"
              />
            </span>?
          </motion.h1>

          {/* Supporting copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-lg md:text-xl lg:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
          >
            Discover the hottest events in Lagos. From Afrobeats concerts to tech
            conferences, food festivals to networking mixers — your next unforgettable
            experience starts here.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button
              size="lg"
              className="w-full sm:w-auto gap-3 text-lg px-10 py-4 shadow-lg hover:shadow-xl transition-all bg-white text-black hover:bg-white/90"
              onClick={() => (window.location.href = "/discover")}
            >
              <Search className="h-5 w-5" />
              Explore Events
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto gap-3 text-lg px-10 py-4 border-2 border-white/30 hover:border-white/50 hover:bg-white/10 transition-all text-white"
              onClick={() => (window.location.href = "/organizer/apply")}
            >
              <Ticket className="h-5 w-5" />
              Host an Event
            </Button>
          </motion.div>

          {/* Slide indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center justify-center gap-2 mb-12"
            role="tablist"
            aria-label="Hero slide indicators"
          >
            {heroImages.map((_, index) => (
              <button
                key={index}
                role="tab"
                aria-selected={index === currentIndex}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all duration-500 ease-[0.25,0.46,0.45,0.94] focus:outline-none focus:ring-2 focus:ring-amber-400/50",
                  index === currentIndex
                    ? "bg-amber-400 w-8 shadow-lg shadow-amber-400/30"
                    : "bg-white/40 hover:bg-white/60"
                )}
              />
            ))}
          </motion.div>

          {/* Trust indicators / Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-wrap items-center justify-center gap-8 md:gap-12 text-sm text-white/70 border-t border-white/10 pt-8 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Events this month</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4" />
              <span>Lagos venues</span>
            </div>
            <div className="flex items-center gap-2">
              <Crown className="h-4 w-4" />
              <span>Verified organizers</span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4" />
              <span>Happening tonight</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturedEventsSection() {
  const { data: events, isLoading } = useQuery({
    queryKey: ["homepage-featured-events"],
    queryFn: () => getFeaturedEvents(),
  });

  const featuredEvents = events ?? DEMO_EVENTS.filter((e) => e.is_featured);

  return (
    <section className="py-16" aria-label="Featured events">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl font-bold">Featured Events</h2>
          <Link
            to="/discover"
            search={{ featured: "true" }}
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}

function UpcomingEventsSection() {
  const { data: events, isLoading } = useQuery({
    queryKey: ["homepage-upcoming-events"],
    queryFn: () => getUpcomingEvents(),
  });

  const upcomingEvents = events ?? DEMO_EVENTS;
  const categories = DEMO_CATEGORIES;

  return (
    <section className="py-16" aria-label="Upcoming events">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl font-bold">Upcoming Events</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <Button
              variant="outline"
              size="sm"
              className="border border-primary text-primary hover:bg-primary/10"
              onClick={() => (window.location.href = "/discover")}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                size="sm"
                className="border border-primary text-primary hover:bg-primary/10"
                onClick={() =>
                  (window.location.href = `/discover?category=${encodeURIComponent(category)}`)
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Button
            variant="outline"
            size="lg"
            className="gap-2"
            onClick={() => (window.location.href = "/discover")}
          >
            View All Events
            <ArrowRight className="h-4 w-4" />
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

  const { data: categories } = useQuery({
    queryKey: ["homepage-categories"],
    queryFn: () => getCategories(),
  });

  const liveCategories = categories && categories.length > 0 ? categories : DEMO_CATEGORIES;

  return (
    <section className="py-16" aria-label="Event categories">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl font-bold">Browse by Category</h2>
          <p className="text-muted-foreground mt-2">Find events that match your vibe</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {liveCategories.map((category) => {
            const Icon = categoryIcons[category] || Sparkles;
            return (
              <Link
                key={category}
                to={`/discover?category=${encodeURIComponent(category)}` as `/discover`}
                className="group relative aspect-square rounded-xl overflow-hidden bg-muted border transition-all hover:shadow-lg"
              >
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <Icon className="h-12 w-12 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                </div>
                <div className="absolute inset-0 bg-black/50" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                  <h3 className="font-medium text-foreground">{category}</h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-16 bg-background relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Ready to Host Your Own Event?
          </h2>
          <p className="text-lg text-muted-foreground/80 mb-8">
            Join thousands of organizers using DETTYCONNECT to sell tickets, manage attendees, and
            grow their events.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="gap-2 text-lg px-8 py-3"
            onClick={() => (window.location.href = "/organizer/apply")}
          >
            <Users className="h-5 w-5" />
            Become an Organizer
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
    <div className="flex flex-col">
      <HeroSection />
      <FeaturedEventsSection />
      <UpcomingEventsSection />
      <CategoriesSection />
      <CTASection />
    </div>
  );
}