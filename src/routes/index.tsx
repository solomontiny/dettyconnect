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
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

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
    name: "Afrobeats Festival Lagos",
    slug: "afrobeats-festival-lagos",
    description:
      "Experience the biggest Afrobeats festival of the year featuring top Nigerian and international artists. Three days of non-stop music, food, and culture.",
    category: "Music",
    banner_url: "/images/afrobeats-festival.png",
    starts_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    ends_at: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(),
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
    name: "Detty December Stage",
    slug: "detty-december-stage",
    description:
      "The ultimate Detty December experience with live performances, DJ sets, and surprise guests. Welcome the new year in style!",
    category: "Festival",
    banner_url: "/images/detty-december-stage.png",
    starts_at: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    ends_at: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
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
    name: "Lagos Cruise Party",
    slug: "lagos-cruise-party",
    description:
      "Sail along the Lagos coastline with premium drinks, live DJ, and stunning views of the city skyline. An unforgettable night on water.",
    category: "Music",
    banner_url: "/images/lagos-cruise.png",
    starts_at: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
    ends_at: null,
    venue: "Five Cowries Terminal",
    address: "Falomo, Ikoyi",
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
    name: "Tech Connect Conference",
    slug: "tech-connect-conference",
    description:
      "Nigeria's premier technology conference bringing together developers, founders, and investors. Workshops, keynotes, and networking.",
    category: "Technology",
    banner_url: "/images/lagos-rooftop.png",
    starts_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    ends_at: new Date(Date.now() + 32 * 24 * 60 * 60 * 1000).toISOString(),
    venue: "Landmark Event Centre",
    address: "Water Corporation Rd, Victoria Island",
    city: "Lagos",
    status: "published",
    is_featured: false,
    ticket_types: [
      { id: "t8", name: "Student", price_ngn: 5000, total_quantity: 100 },
      { id: "t9", name: "Professional", price_ngn: 25000, total_quantity: 200 },
      { id: "t10", name: "Corporate", price_ngn: 50000, total_quantity: 50 },
    ],
  },
  {
    id: "demo-5",
    name: "Lagos Rooftop Sundowner",
    slug: "lagos-rooftop-sundowner",
    description:
      "Chill vibes, great company, and the best sunset views in Lagos. Live acoustic sets and curated cocktails every Friday.",
    category: "Food & Drink",
    banner_url: "/images/lagos-rooftop.png",
    starts_at: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    ends_at: null,
    venue: "Sky Restaurant & Lounge",
    address: "12A Adeola Odeku St, Victoria Island",
    city: "Lagos",
    status: "published",
    is_featured: false,
    ticket_types: [{ id: "t11", name: "Entry", price_ngn: 10000, total_quantity: 100 }],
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
    ticket_types: [{ id: "t12", name: "Free Entry", price_ngn: 0, total_quantity: 80 }],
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
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20" variant="secondary">
            <Sparkles className="mr-1.5 h-3 w-3" /> Now serving Lagos & beyond
          </Badge>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            Lagos, What&apos;s the <span className="text-primary">Move</span>?
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover the hottest events in Lagos. From Afrobeats concerts to tech conferences, food
            festivals to networking mixers — your next unforgettable experience starts here.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto gap-2 text-lg px-8 py-3"
              onClick={() => (window.location.href = "/discover")}
            >
              <Search className="h-5 w-5" />
              Explore Events
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto gap-2 text-lg px-8 py-3"
              onClick={() => (window.location.href = "/organizer/apply")}
            >
              <Ticket className="h-5 w-5" />
              Host an Event
            </Button>
          </div>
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
          <p className="text-lg text-primary-foreground/80 mb-8">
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