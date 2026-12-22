import { Link, useSearch, useNavigate, createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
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
  MapPin,
  Navigation,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
  Star,
  Map,
  List,
  Clock,
  Loader2,
  Target,
  RefreshCw,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { EventCard, EventCardSkeleton } from "@/components/event-card";
import { getNearbyEvents, getCategories, getCities, getExternalEvents } from "./-near-you.server";
import { DISTANCE_OPTIONS, DATE_FILTER_OPTIONS } from "@/lib/near-you";
import { useI18n } from "@/lib/i18n";
import { z } from "zod";
import type { NearbyEvent } from "@/lib/near-you";

const nearbySearchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  date_filter: z.string().optional(),
  distance: z.string().optional(),
  city: z.string().optional(),
  lat: z.string().optional(),
  lng: z.string().optional(),
  page: z.string().optional(),
  limit: z.string().optional(),
  view: z.string().optional(),
});

type NearbyFilters = z.infer<typeof nearbySearchSchema>;

function DistanceFilterButton({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {DISTANCE_OPTIONS.map((option) => (
        <Button
          key={option.value}
          variant={selected === option.value ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(option.value)}
          className="whitespace-nowrap"
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}

function DateFilterButton({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {DATE_FILTER_OPTIONS.map((option) => (
        <Button
          key={option.value}
          variant={selected === option.value ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(option.value)}
          className="whitespace-nowrap"
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}

function NearbyFiltersPanel({
  categories,
  cities,
  onClearFilters,
  hasActiveFilters,
  userLocation,
  onLocationChange,
}: {
  categories: string[];
  cities: string[];
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  userLocation: { lat: number; lng: number } | null;
  onLocationChange: (lat: number, lng: number) => void;
}) {
  const { t } = useI18n();
  const search = useSearch({ from: "/near-you" });
  const navigate = useNavigate();

  const updateSearch = (key: keyof NearbyFilters, value: string | undefined) => {
    const newSearch = { ...search };
    if (value) {
      newSearch[key] = value;
    } else {
      delete newSearch[key];
    }
    delete newSearch.page;
    navigate({ search: newSearch as any });
  };

  const activeFilterCount = Object.entries(search).filter(
    ([k, v]) => k !== "page" && k !== "limit" && k !== "view" && v,
  ).length;

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert(t("nearYou.allowLocation"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        onLocationChange(latitude, longitude);
        updateSearch("lat", String(latitude));
        updateSearch("lng", String(longitude));
      },
      (error) => {
        console.error("Geolocation error:", error);
        alert(t("nearYou.allowLocation"));
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  };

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
        {/* Location Section */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2">
            {t("settings.country")}
          </label>
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant={userLocation ? "default" : "outline"}
                size="sm"
                onClick={handleGetLocation}
                className="flex-1 gap-2 justify-center"
              >
                <Navigation className="h-4 w-4" />
                {userLocation ? t("nearYou.useLocation") : t("nearYou.useLocation")}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  updateSearch("lat", undefined);
                  updateSearch("lng", undefined);
                  onLocationChange(0, 0);
                }}
                disabled={!userLocation}
                className="flex-1 gap-2 justify-center"
              >
                <X className="h-4 w-4" />
                Clear Location
              </Button>
            </div>
            <Select
              value={search["city"] || "__all__"}
              onValueChange={(v) => updateSearch("city", v === "__all__" ? undefined : v)}
            >
              <SelectTrigger
                className={search["city"] ? "border-amber-700 ring-1 ring-amber-700/20" : ""}
              >
                <SelectValue placeholder="Or select a city" />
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
            {userLocation && (
              <p className="text-xs text-muted-foreground">
                Lat: {userLocation.lat.toFixed(4)}, Lng: {userLocation.lng.toFixed(4)}
              </p>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2">
            Distance
          </label>
          <DistanceFilterButton
            selected={search["distance"] || "50"}
            onSelect={(v) => updateSearch("distance", v === "50" ? undefined : v)}
          />
        </div>

        <div className="pt-4 border-t border-border/50">
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2">
            When
          </label>
          <DateFilterButton
            selected={search["date_filter"] || "upcoming"}
            onSelect={(v) => updateSearch("date_filter", v === "upcoming" ? undefined : v)}
          />
        </div>

        <div className="pt-4 border-t border-border/50">
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2">
            {t("discover.categories")}
          </label>
          <Select
            value={search["category"] || "__all__"}
            onValueChange={(v) => updateSearch("category", v === "__all__" ? undefined : v)}
          >
            <SelectTrigger
              className={search["category"] ? "border-amber-700 ring-1 ring-amber-700/20" : ""}
            >
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__all__">All categories</SelectItem>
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
            htmlFor="search"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2"
          >
            Search
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Search events, venues, artists..."
              value={search["q"] ?? ""}
              onChange={(e) => updateSearch("q", e.target.value || undefined)}
              className={`pl-10 ${search["q"] ? "border-amber-700 ring-1 ring-amber-700/20" : ""}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function NearbyResults({
  events,
  totalCount,
  page,
  totalPages,
  isLoading,
  isError,
  onRetry,
  hasActiveFilters,
  view,
  onViewChange,
  userLocation,
}: {
  events: NearbyEvent[];
  totalCount: number;
  page: number;
  totalPages: number;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  hasActiveFilters: boolean;
  view: "list" | "map";
  onViewChange: (view: "list" | "map") => void;
  userLocation: { lat: number; lng: number } | null;
}) {
  const { t } = useI18n();
  const search = useSearch({ from: "/near-you" });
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
        <h3 className="text-xl font-semibold mb-2">{t("nearYou.noEventsFound")}</h3>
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
                <MapPin className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground/50" />
              </div>
              <div
                className="absolute -inset-1 rounded-full border border-border/50 animate-pulse"
                aria-hidden="true"
              />
            </div>
          </div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
            {t("nearYou.noEventsFound")}
          </h3>
          <p className="text-muted-foreground mb-8 max-w-sm mx-auto leading-relaxed">
            {hasActiveFilters
              ? "No events match your current filters. Try broadening your search or adjusting the filters."
              : "No published events available right now. Check back soon for new experiences near you."}
          </p>
          {hasActiveFilters && (
            <Button
              variant="outline"
              onClick={() => {
                navigate({ search: {} as any });
              }}
              className="gap-2"
            >
              <X className="h-4 w-4" />
              {t("discover.clearFilters")}
            </Button>
          )}
        </div>
      </div>
    );
  }

  if (view === "map") {
    return (
      <div className="relative h-[60vh] w-full rounded-lg overflow-hidden border border-border">
        <div className="absolute inset-0 bg-muted flex items-center justify-center">
          <div className="text-center p-4">
            <Map className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
            <p className="text-lg font-medium">Map view coming soon</p>
            <p className="text-sm text-muted-foreground mt-1">
              Map integration with event markers will be available in a future update.
            </p>
            <Button variant="outline" onClick={() => onViewChange("list")} className="mt-4 gap-2">
              <List className="h-4 w-4" />
              Switch to List View
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            showDistance={event.distance_km !== undefined && event.distance_km !== null}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => {
              navigate({ search: { ...search, page: String(page - 1) } as any });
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
              navigate({ search: { ...search, page: String(page + 1) } as any });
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

function NearYouPage() {
  const { t } = useI18n();
  const search = useSearch({ from: "/near-you" });
  const navigate = useNavigate();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [view, setView] = useState<"list" | "map">((search.view as "list" | "map") || "list");

  // Initialize user location from search params
  useEffect(() => {
    if (search.lat && search.lng) {
      const lat = parseFloat(search.lat);
      const lng = parseFloat(search.lng);
      if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
        setUserLocation({ lat, lng });
      }
    }
    // Set Lagos as default location when no GPS permission and no city selected
    if (!userLocation && !search.city) {
      setUserLocation({ lat: 6.5244, lng: 3.3792 });
    }
  }, [search.lat, search.lng, userLocation, search.city]);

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
    queryKey: ["nearby-events", search],
    queryFn: () => getNearbyEvents({ data: search }),
  });

  const { data: externalEvents } = useQuery({
    queryKey: ["external-events-nearby", search],
    queryFn: () =>
      getExternalEvents({
        data: {
          q: search.q,
          category: search.category,
          city: search.city,
        },
      }),
  });

  const hasActiveFilters = Object.keys(search).some(
    (key) =>
      !["page", "limit", "view", "lat", "lng"].includes(key) && search[key as keyof NearbyFilters],
  );

  const handleViewChange = (newView: "list" | "map") => {
    setView(newView);
    navigate({ search: { ...search, view: newView } as any });
  };

  const handleLocationChange = (lat: number, lng: number) => {
    setUserLocation({ lat, lng });
  };

  const clearFilters = () => {
    navigate({ search: { view } as any });
    setMobileFiltersOpen(false);
    setUserLocation(null);
  };

  return (
    <div className="dc-container py-8 md:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-border pb-6">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
            DETTYCONNECT / NEAR YOU
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            {t("nearYou.title")}
          </h1>
          <p className="text-muted-foreground mt-2">{t("nearYou.subtitle")}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="lg:hidden gap-2 self-start sm:self-auto w-full sm:w-auto"
              >
                <SlidersHorizontal className="h-4 w-4" />
                {t("discover.filters")}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[88vw] max-w-sm overflow-y-auto">
              <SheetHeader className="mb-4">
                <SheetTitle>{t("discover.filters")}</SheetTitle>
              </SheetHeader>
              <NearbyFiltersPanel
                categories={categories ?? []}
                cities={cities ?? []}
                onClearFilters={clearFilters}
                hasActiveFilters={hasActiveFilters}
                userLocation={userLocation}
                onLocationChange={handleLocationChange}
              />
            </SheetContent>
          </Sheet>

          <div className="flex items-center gap-2">
            <Button
              variant={view === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => handleViewChange("list")}
              className="gap-2"
            >
              <List className="h-4 w-4" />
              <span className="hidden sm:inline">List</span>
            </Button>
            <Button
              variant={view === "map" ? "default" : "outline"}
              size="sm"
              onClick={() => handleViewChange("map")}
              className="gap-2"
            >
              <Map className="h-4 w-4" />
              <span className="hidden sm:inline">Map</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 flex-shrink-0 hidden lg:block">
          <NearbyFiltersPanel
            categories={categories ?? []}
            cities={cities ?? []}
            onClearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
            userLocation={userLocation}
            onLocationChange={handleLocationChange}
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
                  More events from Ticketmaster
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
          <NearbyResults
            events={eventsData?.events ?? []}
            totalCount={eventsData?.totalCount ?? 0}
            page={eventsData?.page ?? 1}
            totalPages={eventsData?.totalPages ?? 1}
            isLoading={eventsLoading}
            isError={eventsError}
            onRetry={() => void refetch()}
            hasActiveFilters={hasActiveFilters}
            view={view}
            onViewChange={handleViewChange}
            userLocation={userLocation}
          />
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/near-you")({
  component: NearYouPage,
  validateSearch: nearbySearchSchema,
});
