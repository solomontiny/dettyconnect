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
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";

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
    return data as Event[];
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
    return data as Event[];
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

function EventCard({ event }: { event: Event }) {
  const minPrice =
    event.ticket_types.length > 0 ? Math.min(...event.ticket_types.map((t) => t.price_ngn)) : 0;

  const hasPaidTickets = event.ticket_types.some((t) => t.price_ngn > 0);

  return (
    <Link to={`/events/${event.slug}`} className="group block">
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
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted py-20 md:py-32">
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
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>
    </section>
  );
}

function FeaturedEventsSection() {
  const { data: featuredEvents, isLoading: featuredLoading } = useQuery({
    queryKey: ["featured-events"],
    queryFn: () => getFeaturedEvents(),
  });

  if (featuredLoading) {
    return (
      <section className="py-16" aria-label="Featured events loading">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold">Featured Events</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="aspect-video bg-muted" />
                <CardHeader className="p-4">
                  <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-6 bg-muted rounded w-1/2" />
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="h-4 bg-muted rounded mb-2" />
                  <div className="h-4 bg-muted rounded w-5/6" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!featuredEvents || featuredEvents.length === 0) {
    return null;
  }

  return (
    <section className="py-16" aria-label="Featured events">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl font-bold">Featured Events</h2>
          <Link
            to="/discover?featured=true"
            className="text-sm font-medium text-primary hover:underline"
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
  const { data: upcomingEvents, isLoading: upcomingLoading } = useQuery({
    queryKey: ["upcoming-events"],
    queryFn: () => getUpcomingEvents(),
  });

  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
  });

  if (upcomingLoading) {
    return (
      <section className="py-16 bg-muted/30" aria-label="Upcoming events loading">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold">Upcoming Events</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="aspect-video bg-muted" />
                <CardHeader className="p-4">
                  <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-6 bg-muted rounded w-1/2" />
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-muted/30" aria-label="Upcoming events">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl font-bold">Upcoming Events</h2>
          {!categoriesLoading && categories && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              <Button
                variant={!categoriesLoading && "outline"}
                size="sm"
                className="bg-primary text-primary-foreground"
                onClick={() => (window.location.href = "/discover")}
              >
                All
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    (window.location.href = `/discover?category=${encodeURIComponent(category)}`)
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingEvents?.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        {upcomingEvents && upcomingEvents.length > 0 && (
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
        )}
      </div>
    </section>
  );
}

function CategoriesSection() {
  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
  });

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

  if (isLoading || !categories || categories.length === 0) {
    return null;
  }

  return (
    <section className="py-16" aria-label="Event categories">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl font-bold">Browse by Category</h2>
          <p className="text-muted-foreground mt-2">Find events that match your vibe</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = categoryIcons[category] || Sparkles;
            return (
              <Link
                key={category}
                to={`/discover?category=${encodeURIComponent(category)}`}
                className="group relative aspect-square rounded-xl overflow-hidden bg-muted border transition-all hover:shadow-lg"
              >
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <Icon className="h-12 w-12 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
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
    <section className="py-16 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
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
