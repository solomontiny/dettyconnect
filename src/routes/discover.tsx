import { useSearch, useNavigate, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Ticket,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { EventCard, EventCardSkeleton } from "@/components/event-card";
import { DEMO_CATEGORIES, type EventItem } from "@/lib/events";

interface DiscoverFilters {
  q?: string | undefined;
  category?: string | undefined;
  date_from?: string | undefined;
  date_to?: string | undefined;
  city?: string | undefined;
  featured?: string | undefined;
  page?: string | undefined;
  limit?: string | undefined;
}

const ALL_SELECT_VALUE = "__all__";

export const getEvents = createServerFn({ method: "GET" })
  .validator((search: DiscoverFilters) => search)
  .handler(async ({ data: search }) => {
    const {
      q,
      category,
      date_from,
      date_to,
      city,
      featured,
      page = "1",
      limit = "12",
    } = search ?? {};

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

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, parseInt(limit, 10) || 12);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;

    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) throw error;

    return {
      events: data as EventItem[],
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

function DiscoverFiltersPanel({
  categories,
  cities,
  search,
  onUpdateFilter,
  onClearFilters,
  hasActiveFilters,
}: {
  categories: string[];
  cities: string[];
  search: DiscoverFilters;
  onUpdateFilter: (key: keyof DiscoverFilters, value: string | undefined) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
          Refine Results
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="filter-category"
            className="block text-xs font-medium text-foreground mb-2"
          >
            Category
          </label>
          <Select
            value={search.category || ALL_SELECT_VALUE}
            onValueChange={(v) =>
              onUpdateFilter("category", v === ALL_SELECT_VALUE ? undefined : v)
            }
          >
            <SelectTrigger id="filter-category" className="h-10 bg-background">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_SELECT_VALUE}>All categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label htmlFor="filter-city" className="block text-xs font-medium text-foreground mb-2">
            City
          </label>
          <Select
            value={search.city || ALL_SELECT_VALUE}
            onValueChange={(v) => onUpdateFilter("city", v === ALL_SELECT_VALUE ? undefined : v)}
          >
            <SelectTrigger id="filter-city" className="h-10 bg-background">
              <SelectValue placeholder="All cities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_SELECT_VALUE}>All cities</SelectItem>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <label htmlFor="date_from" className="block text-xs font-medium text-foreground mb-2">
              From Date
            </label>
            <Input
              id="date_from"
              type="date"
              value={search.date_from ?? ""}
              onChange={(e) => onUpdateFilter("date_from", e.target.value || undefined)}
              className="h-10 text-sm bg-background"
            />
          </div>
          <div>
            <label htmlFor="date_to" className="block text-xs font-medium text-foreground mb-2">
              To Date
            </label>
            <Input
              id="date_to"
              type="date"
              value={search.date_to ?? ""}
              onChange={(e) => onUpdateFilter("date_to", e.target.value || undefined)}
              className="h-10 text-sm bg-background"
            />
          </div>
        </div>

        <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={search.featured === "true"}
            onChange={(e) => onUpdateFilter("featured", e.target.checked ? "true" : undefined)}
            className="h-4 w-4 rounded-xs border-input accent-foreground cursor-pointer"
          />
          <span className="text-sm font-medium text-foreground">Featured events only</span>
        </label>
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
  isError,
  onRetry,
  onClearFilters,
  onPageChange,
}: {
  events: EventItem[];
  totalCount: number;
  page: number;
  totalPages: number;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onClearFilters: () => void;
  onPageChange: (nextPage: number) => void;
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <EventCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-sm border border-border bg-secondary/35 px-6 py-16 text-center">
        <AlertCircle className="mx-auto mb-4 h-10 w-10 text-muted-foreground" aria-hidden="true" />
        <h3 className="font-display text-2xl font-bold text-foreground">
          Unable to load events right now
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          We ran into a problem fetching live listings from the database. Please try again.
        </p>
        <Button variant="outline" onClick={onRetry} className="mt-6 gap-2">
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try again
        </Button>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="rounded-sm border border-border bg-secondary/35 px-6 py-16 text-center">
        <Ticket className="mx-auto mb-4 h-10 w-10 text-muted-foreground/60" aria-hidden="true" />
        <h3 className="font-display text-2xl font-bold text-foreground">No events found</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Try clearing a filter or searching for another venue, artist, or category in Lagos.
        </p>
        <Button variant="outline" onClick={onClearFilters} className="mt-6 gap-2">
          <X className="h-4 w-4" aria-hidden="true" />
          Clear all filters
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="mb-5 flex items-center justify-between text-xs font-medium text-muted-foreground">
        <span>
          Showing {events.length} of {totalCount} event{totalCount === 1 ? "" : "s"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event} className="dc-fade-in" />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-3 border-t border-border pt-8">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="gap-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous
          </Button>
          <span className="px-3 text-xs font-medium text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="gap-1.5"
          >
            Next
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      )}
    </>
  );
}

function DiscoverPage() {
  const search = useSearch({ from: "/discover", strict: false }) as DiscoverFilters;
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState(search.q ?? "");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSearchInput(search.q ?? "");
  }, [search.q]);

  const updateSearch = (key: keyof DiscoverFilters, value: string | undefined) => {
    const nextSearch: Record<string, string | undefined> = { ...search };
    if (value) {
      nextSearch[key] = value;
    } else {
      delete nextSearch[key];
    }
    if (key !== "page") {
      delete nextSearch["page"];
    }
    navigate({
      to: "/discover",
      search: nextSearch as DiscoverFilters,
    });
  };

  useEffect(() => {
    const trimmed = searchInput.trim();
    const current = search.q ?? "";
    if (trimmed === current) return;

    const timer = window.setTimeout(() => {
      updateSearch("q", trimmed || undefined);
    }, 260);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const clearAllFilters = () => {
    setSearchInput("");
    navigate({ to: "/discover", search: {} });
  };

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
    retry: 1,
  });

  const { data: citiesData } = useQuery({
    queryKey: ["cities"],
    queryFn: () => getCities(),
    retry: 1,
  });

  const {
    data: eventsData,
    isLoading: eventsLoading,
    isError: eventsError,
    refetch: refetchEvents,
  } = useQuery({
    queryKey: ["events", search],
    queryFn: () => getEvents({ data: search }),
    retry: 1,
  });

  const categories =
    categoriesData && categoriesData.length > 0 ? categoriesData : [...DEMO_CATEGORIES];
  const cities = citiesData && citiesData.length > 0 ? citiesData : ["Lagos"];

  const hasActiveFilters = Boolean(
    search.q ||
    search.category ||
    search.city ||
    search.date_from ||
    search.date_to ||
    search.featured === "true",
  );

  const displayedEvents = eventsData?.events ?? [];
  const displayedTotal = eventsData?.totalCount ?? 0;
  const currentPage = eventsData?.page ?? 1;
  const totalPages = eventsData?.totalPages ?? 1;

  const activeFilterChips: Array<{ key: keyof DiscoverFilters; label: string }> = [
    ...(search.q ? [{ key: "q" as const, label: `"${search.q}"` }] : []),
    ...(search.category ? [{ key: "category" as const, label: search.category }] : []),
    ...(search.city ? [{ key: "city" as const, label: search.city }] : []),
    ...(search.featured === "true" ? [{ key: "featured" as const, label: "Featured" }] : []),
    ...(search.date_from ? [{ key: "date_from" as const, label: `From ${search.date_from}` }] : []),
    ...(search.date_to ? [{ key: "date_to" as const, label: `To ${search.date_to}` }] : []),
  ];

  return (
    <div className="py-10 md:py-14">
      <div className="dc-container">
        <div className="border-b border-border pb-8 dc-animate-in">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Lagos Event Calendar
          </p>
          <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
                Discover Events
              </h1>
              <p className="mt-2 text-base text-muted-foreground">
                Concerts, club nights, rooftop sundowners, and tech gatherings across Lagos.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-xl">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="discover-search"
                type="search"
                placeholder="Search by event, artist, or venue..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label="Search events"
                className="h-11 bg-background pl-10 pr-9"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    updateSearch("q", undefined);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="lg:hidden">
              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="h-11 w-full sm:w-auto gap-2">
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                    Filters
                    {activeFilterChips.length > 0 && (
                      <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground px-1.5 text-[11px] font-semibold text-background">
                        {activeFilterChips.length}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[88vw] max-w-sm overflow-y-auto p-6">
                  <SheetHeader className="mb-6 text-left">
                    <SheetTitle className="font-display text-2xl">Filters</SheetTitle>
                  </SheetHeader>
                  <DiscoverFiltersPanel
                    categories={categories}
                    cities={cities}
                    search={search}
                    onUpdateFilter={updateSearch}
                    onClearFilters={() => {
                      clearAllFilters();
                      setMobileFiltersOpen(false);
                    }}
                    hasActiveFilters={hasActiveFilters}
                  />
                </SheetContent>
              </Sheet>
            </div>
          </div>

          <div
            className="mt-5 flex items-center gap-2 overflow-x-auto pb-1"
            role="group"
            aria-label="Quick category filter"
          >
            <button
              type="button"
              onClick={() => updateSearch("category", undefined)}
              className={cn(
                "dc-interactive shrink-0 cursor-pointer rounded-sm border px-3.5 py-1.5 text-xs font-medium",
                !search.category
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground",
              )}
            >
              All
            </button>
            {categories.map((cat) => {
              const active = search.category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => updateSearch("category", active ? undefined : cat)}
                  className={cn(
                    "dc-interactive shrink-0 cursor-pointer rounded-sm border px-3.5 py-1.5 text-xs font-medium",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:gap-12">
          <aside className="hidden lg:block lg:w-64 lg:shrink-0">
            <div className="sticky top-24 rounded-sm border border-border bg-background p-5">
              <DiscoverFiltersPanel
                categories={categories}
                cities={cities}
                search={search}
                onUpdateFilter={updateSearch}
                onClearFilters={clearAllFilters}
                hasActiveFilters={hasActiveFilters}
              />
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            {activeFilterChips.length > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => {
                      if (chip.key === "q") setSearchInput("");
                      updateSearch(chip.key, undefined);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-foreground hover:border-foreground/40"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}

            <DiscoverResults
              events={displayedEvents}
              totalCount={displayedTotal}
              page={currentPage}
              totalPages={totalPages}
              isLoading={eventsLoading}
              isError={eventsError}
              onRetry={() => void refetchEvents()}
              onClearFilters={clearAllFilters}
              onPageChange={(nextPage) => updateSearch("page", String(nextPage))}
            />
          </div>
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
