import { Link, useSearch, useNavigate, createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, MapPin, Ticket, ArrowRight, Search, Filter, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";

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

interface DiscoverFilters {
  q?: string;
  category?: string;
  date_from?: string;
  date_to?: string;
  city?: string;
  featured?: string;
  page?: string;
  limit?: string;
}

export const getEvents = createServerFn({ method: "GET" })
  .validator((search: DiscoverFilters) => search)
  .handler(async ({ search }) => {
    const { q, category, date_from, date_to, city, featured, page = "1", limit = "12" } = search;

    let query = supabase
      .from("events")
      .select(
        `
        *,
        ticket_types (id, name, price_ngn, total_quantity)
      `,
        { count: "exact" },
      )
      .eq("status", "published")
      .gte("starts_at", new Date().toISOString())
      .order("starts_at", { ascending: true });

    if (q) {
      query = query.or(`name.ilike.%${q}%,description.ilike.%${q}%,venue.ilike.%${q}%`);
    }
    if (category) {
      query = query.eq("category", category);
    }
    if (city) {
      query = query.eq("city", city);
    }
    if (featured === "true") {
      query = query.eq("is_featured", true);
    }
    if (date_from) {
      query = query.gte("starts_at", date_from);
    }
    if (date_to) {
      query = query.lte("starts_at", date_to);
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;

    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) throw error;

    return {
      events: data as Event[],
      totalCount: count ?? 0,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil((count ?? 0) / limitNum),
    };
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

export const getCities = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const { data, error } = await supabase
      .from("events")
      .select("city")
      .eq("status", "published")
      .gte("starts_at", new Date().toISOString());

    if (error) throw error;

    const cities = [...new Set(data.map((e) => e.city))];
    return cities;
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
            <div className="w-full h-full flex items-center justify-center bg-gray-800">
              <Ticket className="h-12 w-12 text-muted-foreground" />
            </div>
          )}
          <div className="absolute top-2 left-2 flex gap-1">
            <Badge className="bg-primary/90 text-primary-foreground">{event.category}</Badge>
            {event.is_featured && (
              <Badge className="bg-primary/50 text-primary flex items-center gap-1">
                <Star className="h-3 w-3" /> Featured
              </Badge>
            )}
          </div>
          {hasPaidTickets && (
            <div className="absolute bottom-2 right-2 bg-gray-800/80 rounded-full text-xs font-medium">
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

function DiscoverFiltersPanel({
  categories,
  cities,
  onClearFilters,
  hasActiveFilters,
}: {
  categories: string[];
  cities: string[];
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}) {
  const search = useSearch({ from: "/discover", strict: false }) as DiscoverFilters;
  const navigate = useNavigate();

  const updateSearch = (key: string, value: string | undefined) => {
    const newSearch = { ...search } as Record<string, string | undefined>;
    if (value) {
      newSearch[key] = value;
    } else {
      delete newSearch[key];
    }
    delete newSearch["page"];
    navigate({ search: newSearch as DiscoverFilters } as any);
  };

  return (
    <div className="bg-card border rounded-xl p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters} className="gap-1">
            <X className="h-3.5 w-3.5" />
            Clear all
          </Button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="search" className="block text-sm font-medium mb-2">
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Search events..."
              value={search.q ?? ""}
              onChange={(e) => updateSearch("q", e.target.value || undefined)}
              className="pl-10"
            />
          </div>
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium mb-2">
            Category
          </label>
          <Select
            value={search.category ?? ""}
            onValueChange={(v) => updateSearch("category", v || undefined)}
          >
            <SelectTrigger id="category">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-medium mb-2">
            City
          </label>
          <Select
            value={search.city ?? ""}
            onValueChange={(v) => updateSearch("city", v || undefined)}
          >
            <SelectTrigger id="city">
              <SelectValue placeholder="All cities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All cities</SelectItem>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="date_from" className="block text-sm font-medium mb-2">
              From Date
            </label>
            <Input
              id="date_from"
              type="date"
              value={search.date_from ?? ""}
              onChange={(e) => updateSearch("date_from", e.target.value || undefined)}
              className="text-sm"
            />
          </div>
          <div>
            <label htmlFor="date_to" className="block text-sm font-medium mb-2">
              To Date
            </label>
            <Input
              id="date_to"
              type="date"
              value={search.date_to ?? ""}
              onChange={(e) => updateSearch("date_to", e.target.value || undefined)}
              className="text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={search.featured === "true"}
              onChange={(e) => updateSearch("featured", e.target.checked ? "true" : undefined)}
              className="rounded border-input"
            />
            <span className="text-sm">Featured only</span>
          </label>
        </div>
      </div>
    </div>
  );
}

function DiscoverResults({
  events,
  totalCount,
  page,
  totalPages,
  isLoading,
}: {
  events: Event[];
  totalCount: number;
  page: number;
  totalPages: number;
  isLoading: boolean;
}) {
  const search = useSearch({ from: "/discover", strict: false }) as DiscoverFilters;
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <div className="aspect-video bg-muted" />
            <CardHeader className="p-4">
              <div className="h-4 bg-muted rounded w-3/4 mb-2" />
              <div className="h-6 bg-muted rounded w-1/2" />
            </CardHeader>
          </Card>
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="text-center py-16">
        <Ticket className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">No events found</h3>
        <p className="text-muted-foreground mb-6">Try adjusting your filters or search terms</p>
        <Button variant="outline" onClick={() => navigate({ search: {} as DiscoverFilters } as any)} className="gap-2">
          <X className="h-4 w-4" />
          Clear all filters
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => navigate({ search: { ...search, page: String(page - 1) } as DiscoverFilters } as any)}
          >
            <ChevronDown className="h-4 w-4 rotate-180" />
            Previous
          </Button>
          <span className="text-sm text-muted-foreground px-4">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page === totalPages}
            onClick={() => navigate({ search: { ...search, page: String(page + 1) } })}
          >
            Next
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div>
      )}
    </>
  );
}

function DiscoverPage() {
  const search = useSearch({ from: "/discover", strict: false }) as DiscoverFilters;
  const navigate = useNavigate();

  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
  });

  const { data: cities, isLoading: citiesLoading } = useQuery({
    queryKey: ["cities"],
    queryFn: () => getCities(),
  });

  const { data: eventsData, isLoading: eventsLoading } = useQuery({
    queryKey: ["events", search],
    queryFn: () => getEvents({ data: search }),
  });

  const hasActiveFilters = Object.keys(search).some(
    (key) => key !== "page" && key !== "limit" && search[key as keyof DiscoverFilters],
  );

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-bold">Discover Events</h1>
        <p className="text-muted-foreground mt-2">Find your next experience in Lagos and beyond</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 flex-shrink-0 hidden lg:block">
          <DiscoverFiltersPanel
            categories={categories ?? []}
            cities={cities ?? []}
            onClearFilters={() => navigate({ search: {} as DiscoverFilters })}
            hasActiveFilters={hasActiveFilters}
          />
        </aside>

        <div className="flex-1 min-w-0">
          <DiscoverResults
            events={eventsData?.events ?? []}
            totalCount={eventsData?.totalCount ?? 0}
            page={eventsData?.page ?? 1}
            totalPages={eventsData?.totalPages ?? 1}
            isLoading={eventsLoading}
          />
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/discover")({
  head: () => ({
    meta: [
      { title: "Discover Events in Lagos | DETTYCONNECT" },
      {
        name: "description",
        content: "Browse Lagos events by category, date, and location on DETTYCONNECT.",
      },
      { property: "og:title", content: "Discover Events in Lagos | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Browse Lagos events by category, date, and location on DETTYCONNECT.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DiscoverPage,
  validateSearch: z.object({
    q: z.string().optional(),
    category: z.string().optional(),
    date_from: z.string().optional(),
    date_to: z.string().optional(),
    city: z.string().optional(),
    featured: z.string().optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
  }),
});
