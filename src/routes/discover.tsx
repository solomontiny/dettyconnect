import { Link, useSearch, useNavigate, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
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
  Ticket,
  Search,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";
import { EventCard, EventCardSkeleton, EventCardFeatured } from "@/components/event-card";
import type { EventItem } from "@/lib/events";
import { getTicketmasterLagosEvents, type ExternalEventListing } from "@/lib/event-providers";
import { useI18n } from "@/lib/i18n";

type Event = EventItem;

function normalizeDiscoverRow(row: Record<string, unknown>): Event {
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

const discoverSearchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  date_from: z.string().optional(),
  date_to: z.string().optional(),
  city: z.string().optional(),
  featured: z.string().optional(),
  page: z.string().optional(),
  limit: z.string().optional(),
});

type DiscoverFilters = z.infer<typeof discoverSearchSchema>;

export const getEvents = createServerFn({ method: "GET" })
  .validator((search: DiscoverFilters) => search)
  .handler(async ({ data }) => {
    const { q, category, date_from, date_to, city, featured, page = "1", limit = "12" } = data;

    if (!db) {
      return { events: [], totalCount: 0, page: 1, limit: 12, totalPages: 0 };
    }

    try {
      const pageNum = parseInt(page, 10);
      const limitNum = parseInt(limit, 10);
      const offset = (pageNum - 1) * limitNum;

      // Build WHERE conditions as SQL fragments
      const conditions: Array<ReturnType<typeof sql>> = [
        sql`e.status = 'published'`,
        sql`e.starts_at >= NOW()`,
      ];

      if (q) {
        conditions.push(
          sql`(e.name ILIKE ${`%${q}%`} OR e.description ILIKE ${`%${q}%`} OR e.venue ILIKE ${`%${q}%`})`,
        );
      }
      if (category) {
        conditions.push(sql`e.category = ${category}`);
      }
      if (city) {
        conditions.push(sql`e.city = ${city}`);
      }
      if (featured === "true") {
        conditions.push(sql`e.is_featured = true`);
      }
      if (date_from) {
        conditions.push(sql`e.starts_at >= ${date_from}`);
      }
      if (date_to) {
        conditions.push(sql`e.starts_at <= ${date_to}`);
      }

      const whereClause = sql.join(conditions, sql` AND `);

      // Count total
      const countSql = sql`SELECT COUNT(DISTINCT e.id) as count FROM events e WHERE ${whereClause}`;
      const countResult = await db.execute(countSql);

      const totalCount = parseInt((countResult.rows[0]?.["count"] as string) || "0", 10);

      // Get events with ticket types
      const eventsSql = sql`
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
        WHERE ${whereClause}
        GROUP BY e.id
        ORDER BY e.starts_at ASC
        LIMIT ${limitNum} OFFSET ${offset}
      `;
      const result = await db.execute(eventsSql);

      const events = result.rows.map(normalizeDiscoverRow);

      return {
        events,
        totalCount,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(totalCount / limitNum),
      };
    } catch (error) {
      console.error("[getEvents] Error:", error);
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

      const categories = result.rows.map((e) => e["category"] as string);
      if (categories.length > 0) return categories;
    } catch (error) {
      console.error("[getCategories] Error:", error);
      throw error;
    }
    return [];
  });

export const getCities = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) return [];

    try {
      const result = await db.execute(sql`
        SELECT DISTINCT city
        FROM events
        WHERE status = 'published'
        AND starts_at >= NOW()
        AND city IS NOT NULL
        AND city <> ''
      `);

      const cities = result.rows.map((e) => e["city"] as string);
      if (cities.length > 0) return cities;
    } catch (error) {
      console.error("[getCities] Error:", error);
      throw error;
    }
    return [];
  });

export const getExternalEvents = createServerFn({ method: "GET" })
  .validator(
    (filters: Pick<DiscoverFilters, "q" | "category" | "date_from" | "date_to" | "city">) =>
      filters,
  )
  .handler(async ({ data }): Promise<ExternalEventListing[]> => {
    const apiKey =
      globalThis.__env__?.["TICKETMASTER_API_KEY"] ?? process.env["TICKETMASTER_API_KEY"];
    if (!apiKey) return [];

    try {
      const options: { city?: string; dateFrom?: string; dateTo?: string; category?: string } = {};
      if (data.city) options.city = data.city;
      if (data.category) options.category = data.category;
      if (data.date_from) options.dateFrom = data.date_from;
      if (data.date_to) options.dateTo = data.date_to;
      return await getTicketmasterLagosEvents(apiKey, options);
    } catch (error) {
      console.error("[Ticketmaster discovery] External listings unavailable:", error);
      return [];
    }
  });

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
  const { t } = useI18n();
  const search = useSearch({ from: "/discover" });
  const navigate = useNavigate();

  const updateSearch = (key: keyof DiscoverFilters, value: string | undefined) => {
    const newSearch: DiscoverFilters = { ...search } as DiscoverFilters;
    if (value) {
      newSearch[key] = value;
    } else {
      delete newSearch[key];
    }
    delete newSearch.page;
    // @ts-expect-error - navigate search type complexity
    navigate({ search: newSearch });
  };

  const activeFilterCount = Object.entries(search).filter(
    ([k, v]) => k !== "page" && k !== "limit" && v,
  ).length;

  return (
    <div className="bg-card border border-border p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg">{t("discover.filters")}</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters} className="gap-1.5 text-sm">
            <X className="h-3.5 w-3.5" />
            {t("discover.clearFilters")} ({activeFilterCount})
          </Button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <label
            htmlFor="search"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2"
          >
            {t("discover.filters")}
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              placeholder={t("nav.searchPlaceholder")}
              value={search["q"] ?? ""}
              onChange={(e) => updateSearch("q", e.target.value || undefined)}
              className={`pl-10 ${search["q"] ? "border-amber-700 ring-1 ring-amber-700/20" : ""}`}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <label
            htmlFor="category"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2"
          >
            {t("discover.categories")}
          </label>
          <Select
            value={search["category"] || "__all__"}
            onValueChange={(v) => updateSearch("category", v === "__all__" ? undefined : v)}
          >
            <SelectTrigger
              id="category"
              className={search["category"] ? "border-amber-700 ring-1 ring-amber-700/20" : ""}
            >
              <SelectValue placeholder={t("discover.allEvents")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__all__">{t("discover.allEvents")}</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="pt-4 border-t border-border/50">
          <label
            htmlFor="city"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2"
          >
            {t("discover.cities")}
          </label>
          <Select
            value={search["city"] || "__all__"}
            onValueChange={(v) => updateSearch("city", v === "__all__" ? undefined : v)}
          >
            <SelectTrigger
              id="city"
              className={search["city"] ? "border-amber-700 ring-1 ring-amber-700/20" : ""}
            >
              <SelectValue placeholder="All cities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__all__">All cities</SelectItem>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="pt-4 border-t border-border/50">
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2">
            Date Range
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="date_from" className="sr-only">
                From Date
              </label>
              <Input
                id="date_from"
                type="date"
                value={search["date_from"] ?? ""}
                onChange={(e) => updateSearch("date_from", e.target.value || undefined)}
                className="text-sm"
                placeholder="Start date"
              />
            </div>
            <div>
              <label htmlFor="date_to" className="sr-only">
                To Date
              </label>
              <Input
                id="date_to"
                type="date"
                value={search["date_to"] ?? ""}
                onChange={(e) => updateSearch("date_to", e.target.value || undefined)}
                className="text-sm"
                placeholder="End date"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input
              type="checkbox"
              checked={search["featured"] === "true"}
              onChange={(e) => updateSearch("featured", e.target.checked ? "true" : undefined)}
              className="rounded border-input accent-amber-700 h-4 w-4"
            />
            <span className={search["featured"] === "true" ? "font-medium text-amber-800" : ""}>
              {t("discover.featured")}
            </span>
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
  isError,
  onRetry,
  hasActiveFilters,
}: {
  events: Event[];
  totalCount: number;
  page: number;
  totalPages: number;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  hasActiveFilters: boolean;
}) {
  const { t } = useI18n();
  const search = useSearch({ from: "/discover" });
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <EventCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="border border-border bg-secondary/40 py-16 text-center">
        <h3 className="text-xl font-semibold mb-2">{t("discover.noEventsFound")}</h3>
        <p className="text-muted-foreground mb-5">{t("common.error")}</p>
        <Button variant="outline" onClick={onRetry}>
          {t("common.retry")}
        </Button>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="text-center py-16 md:py-20">
        <div className="mx-auto max-w-sm">
          <div className="mb-6 flex items-center justify-center">
            <div className="relative">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-secondary/50 flex items-center justify-center">
                <Ticket className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground/50" />
              </div>
              <div
                className="absolute -inset-1 rounded-full border border-border/50 animate-pulse"
                aria-hidden="true"
              />
            </div>
          </div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
            {t("discover.noEventsFound")}
          </h3>
          <p className="text-muted-foreground mb-8 max-w-sm mx-auto leading-relaxed">
            {hasActiveFilters
              ? "No events match your current filters. Try broadening your search or adjusting the filters."
              : "No published events available right now. Check back soon for new experiences in Lagos."}
          </p>
          {hasActiveFilters && (
            <Button
              variant="outline"
              onClick={() => {
                // @ts-expect-error - navigate search type complexity
                navigate({ search: {} as DiscoverFilters });
              }}
              className="gap-2"
            >
              <X className="h-4 w-4" />
              {t("discover.clearFilters")}
            </Button>
          )}
          {!hasActiveFilters && (
            <Button asChild variant="secondary" className="mt-4 gap-2">
              <Link to="/discover" search={{ featured: "true" }}>
                <Star className="h-4 w-4" />
                {t("discover.featured")}
              </Link>
            </Button>
          )}
        </div>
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
            onClick={() => {
              // @ts-expect-error - navigate search type complexity
              navigate({ search: { ...search, page: String(page - 1) } as DiscoverFilters });
            }}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <span className="text-sm text-muted-foreground px-4">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page === totalPages}
            onClick={() => {
              // @ts-expect-error - navigate search type complexity
              navigate({ search: { ...search, page: String(page + 1) } as DiscoverFilters });
            }}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </>
  );
}

function DiscoverPage() {
  const { t } = useI18n();
  const search = useSearch({ from: "/discover" });
  const navigate = useNavigate();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
  });

  const { data: cities } = useQuery({
    queryKey: ["cities"],
    queryFn: () => getCities(),
  });

  const {
    data: eventsData,
    isLoading: eventsLoading,
    isError: eventsError,
    refetch,
  } = useQuery({
    queryKey: ["events", search],
    queryFn: () => getEvents({ data: search }),
  });
  const { data: externalEvents } = useQuery({
    queryKey: ["external-events", search],
    queryFn: () =>
      getExternalEvents({
        data: {
          q: search.q,
          category: search.category,
          date_from: search.date_from,
          date_to: search.date_to,
          city: search.city,
        },
      }),
  });

  const hasActiveFilters = Object.keys(search).some(
    (key) => key !== "page" && key !== "limit" && search[key as keyof DiscoverFilters],
  );

  return (
    <div className="dc-container py-8 md:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-border pb-6">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
            DETTYCONNECT / THE CITY
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            {t("discover.title")}
          </h1>
          <p className="text-muted-foreground mt-2">
            {t("discover.subtitle")}
          </p>
        </div>

        <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="lg:hidden gap-2 self-start sm:self-auto">
              <SlidersHorizontal className="h-4 w-4" />
              {t("discover.filters")}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[88vw] max-w-sm overflow-y-auto">
            <SheetHeader className="mb-4">
              <SheetTitle>{t("discover.filters")}</SheetTitle>
            </SheetHeader>
            <DiscoverFiltersPanel
              categories={categories ?? []}
              cities={cities ?? []}
              onClearFilters={() => {
                // @ts-expect-error - navigate search type complexity
                navigate({ search: {} as DiscoverFilters });
                setMobileFiltersOpen(false);
              }}
              hasActiveFilters={hasActiveFilters}
            />
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 flex-shrink-0 hidden lg:block">
          <DiscoverFiltersPanel
            categories={categories ?? []}
            cities={cities ?? []}
            onClearFilters={() => {
              // @ts-expect-error - navigate search type complexity
              navigate({ search: {} as DiscoverFilters });
            }}
            hasActiveFilters={hasActiveFilters}
          />
        </aside>

        <div className="flex-1 min-w-0">
          {externalEvents && externalEvents.length > 0 && (
            <section className="mb-8" aria-labelledby="external-events-heading">
              <div className="mb-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-700">
                  External listings
                </p>
                <h2 id="external-events-heading" className="mt-1 text-xl font-bold">
                  More events near Lagos
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {externalEvents.map((event) => (
                  <a
                    key={event.id}
                    href={event.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid min-h-36 grid-cols-[minmax(0,1fr)_8.5rem] overflow-hidden border border-border bg-white transition-colors hover:border-amber-700/50"
                  >
                    <div className="flex min-w-0 flex-col p-4">
                      <p className="line-clamp-3 font-bold text-foreground group-hover:text-amber-800">
                        {event.name}
                      </p>
                      <p className="mt-auto pt-3 text-xs text-muted-foreground">
                        {[event.venue, event.city].filter(Boolean).join(", ")}
                      </p>
                      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-amber-700">
                        Ticketmaster · External ticket link
                      </p>
                    </div>
                    {event.imageUrl ? (
                      <img
                        src={event.imageUrl}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                        onError={(error) => {
                          error.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="h-full w-full bg-secondary" />
                    )}
                  </a>
                ))}
              </div>
            </section>
          )}
          <DiscoverResults
            events={eventsData?.events ?? []}
            totalCount={eventsData?.totalCount ?? 0}
            page={eventsData?.page ?? 1}
            totalPages={eventsData?.totalPages ?? 1}
            isLoading={eventsLoading}
            isError={eventsError}
            onRetry={() => void refetch()}
            hasActiveFilters={hasActiveFilters}
          />
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/discover")({
  component: DiscoverPage,
  validateSearch: discoverSearchSchema,
});
