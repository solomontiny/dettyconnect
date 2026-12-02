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
import { motion } from "framer-motion";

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
  return (
    <section className="relative overflow-hidden bg-white" aria-label="Hero">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[90vh] lg:min-h-[85vh]">
          {/* Left Side — Wordmark, Headline, Copy, CTAs */}
          <div className="lg:pl-8 lg:pr-4 flex flex-col justify-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mb-8 md:mb-12"
            >
              <img
                src="/dettyconnect-logo-reveal.gif"
                alt="DETTYCONNECT"
                className="w-full max-w-[600px] h-auto object-contain"
                width="600"
                height="300"
                aria-hidden="true"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tighter text-black leading-[1.02] mb-6"
              suppressHydrationWarning
            >
              LAGOS, WHAT'S THE <span className="relative text-amber-500">MOVE?</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-lg md:text-xl lg:text-2xl text-gray-700 mb-10 md:mb-12 max-w-xl leading-relaxed font-light"
            >
              Discover the hottest parties, live experiences and unforgettable events. Find your people,
              book your tickets and make every moment count.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto gap-3 text-lg px-8 py-4 shadow-lg hover:shadow-xl transition-all bg-black text-white hover:bg-gray-900"
                onClick={() => (window.location.href = "/discover")}
              >
                <Search className="h-5 w-5" />
                Explore Events
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto gap-3 text-lg px-8 py-4 border-2 border-gray-300 hover:border-black hover:bg-gray-50 transition-all text-black"
                onClick={() => (window.location.href = "/organizer/apply")}
              >
                <Ticket className="h-5 w-5" />
                Host an Event
              </Button>
            </motion.div>
          </div>

          {/* Right Side — Animated DC Symbol/Logo Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative lg:pl-4 lg:pr-8 hidden lg:block"
            aria-hidden="true"
          >
            <div className="relative aspect-square max-w-[520px] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-white to-amber-50/30 rounded-[40px] blur-[1px]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(251,191,36,0.08)_100%)] rounded-[40px]" />
              <div className="relative z-10 aspect-square flex items-center justify-center rounded-[40px] overflow-hidden bg-white border border-gray-100">
                <img
                  src="/dettyconnect-logo-reveal.gif"
                  alt="DETTYCONNECT DC Symbol"
                  className="w-[70%] h-[70%] object-contain"
                  width="520"
                  height="520"
                  aria-hidden="true"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AdvertisementSection() {
  return (
    <section className="py-16 md:py-20 bg-white border-t border-gray-100" aria-label="Advertisement">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="relative aspect-[21/9] max-w-6xl mx-auto rounded-[24px] overflow-hidden bg-gray-50 border border-gray-200">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-8">
              <div className="inline-flex items-center gap-2 bg-black/5 text-black px-4 py-2 rounded-full text-sm font-medium mb-4">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Advertisement
              </div>
              <p className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-black mb-2">
                Your brand could be here
              </p>
              <p className="text-gray-600 text-lg max-w-md mx-auto">
                Reach Lagos' most active event-goers. Premium placement on DETTYCONNECT's homepage.
              </p>
              <Button
                variant="outline"
                className="mt-6 gap-2 border-gray-300 hover:border-black hover:bg-gray-50"
                onClick={() => (window.location.href = "mailto:advertise@dettyconnect.com")}
              >
                Advertise with DETTYCONNECT
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />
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
            Feel the Energy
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
              className="group relative aspect-[4/5] rounded-[20px] overflow-hidden"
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
  const { data: events, isLoading } = useQuery({
    queryKey: ["homepage-featured-events"],
    queryFn: () => getFeaturedEvents(),
  });

  const featuredEvents = events ?? DEMO_EVENTS.filter((e) => e.is_featured);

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
    <section className="py-16 md:py-20 bg-white" aria-label="Upcoming events">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 md:mb-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-black">Upcoming Events</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <Button
              variant="outline"
              size="sm"
              className="border border-gray-300 text-gray-700 hover:border-black hover:bg-gray-50"
              onClick={() => (window.location.href = "/discover")}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                size="sm"
                className="border border-gray-300 text-gray-700 hover:border-black hover:bg-gray-50"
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
        <div className="text-center mt-10 md:mt-12">
          <Button
            variant="outline"
            size="lg"
            className="gap-2 border-gray-300 text-gray-700 hover:border-black hover:bg-gray-50"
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
    <section className="py-16 md:py-20 bg-gray-50" aria-label="Event categories">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-black">Browse by Category</h2>
          <p className="text-gray-600 mt-2 text-lg">Find events that match your vibe</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {liveCategories.map((category) => {
            const Icon = categoryIcons[category] || Sparkles;
            return (
              <Link
                key={category}
                to={`/discover?category=${encodeURIComponent(category)}` as `/discover`}
                className="group relative aspect-square rounded-xl overflow-hidden bg-muted border border-gray-200 transition-all hover:shadow-lg hover:border-gray-300"
              >
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <Icon className="h-12 w-12 text-gray-400 group-hover:text-black transition-colors" />
                </div>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                  <h3 className="font-medium text-white group-hover:text-amber-300 transition-colors">{category}</h3>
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
            size="lg"
            variant="secondary"
            className="gap-2 text-lg px-8 py-4"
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