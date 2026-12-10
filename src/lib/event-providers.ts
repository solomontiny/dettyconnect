export interface ExternalEventListing {
  id: string;
  name: string;
  startsAt: string;
  venue: string | null;
  city: string | null;
  imageUrl: string | null;
  bookingUrl: string;
  source: "ticketmaster";
}

interface TicketmasterEvent {
  id?: string;
  name?: string;
  url?: string;
  dates?: { start?: { dateTime?: string; localDate?: string } };
  images?: Array<{ url?: string; width?: number }>;
  _embedded?: {
    venues?: Array<{ name?: string; city?: { name?: string } }>;
  };
}

const cache = new Map<string, { expiresAt: number; listings: ExternalEventListing[] }>();

export async function getTicketmasterLagosEvents(
  apiKey: string,
  options: { city?: string; dateFrom?: string; dateTo?: string; category?: string } = {},
): Promise<ExternalEventListing[]> {
  const city = options.city?.trim() || "Lagos";
  const cacheKey = JSON.stringify({
    city,
    dateFrom: options.dateFrom,
    dateTo: options.dateTo,
    category: options.category,
  });
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.listings;

  const url = new URL("https://app.ticketmaster.com/discovery/v2/events.json");
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set("countryCode", "NG");
  url.searchParams.set("city", city);
  url.searchParams.set("size", "20");
  if (options.category) url.searchParams.set("classificationName", options.category);
  if (options.dateFrom) url.searchParams.set("startDateTime", `${options.dateFrom}T00:00:00Z`);
  if (options.dateTo) url.searchParams.set("endDateTime", `${options.dateTo}T23:59:59Z`);

  const response = await fetch(url.toString(), { headers: { accept: "application/json" } });
  if (!response.ok) {
    throw new Error(`Ticketmaster event discovery returned ${response.status}`);
  }
  const payload = (await response.json()) as { _embedded?: { events?: TicketmasterEvent[] } };
  const listings = (payload._embedded?.events ?? [])
    .map((event): ExternalEventListing | null => {
      if (!event.id || !event.name || !event.url) return null;
      const image = [...(event.images ?? [])].sort((a, b) => (b.width ?? 0) - (a.width ?? 0))[0];
      const venue = event._embedded?.venues?.[0];
      return {
        id: event.id,
        name: event.name,
        startsAt: event.dates?.start?.dateTime ?? event.dates?.start?.localDate ?? "",
        venue: venue?.name ?? null,
        city: venue?.city?.name ?? city,
        imageUrl: image?.url ?? null,
        bookingUrl: event.url,
        source: "ticketmaster",
      };
    })
    .filter((event): event is ExternalEventListing => event !== null);

  cache.set(cacheKey, { expiresAt: Date.now() + 15 * 60 * 1000, listings });
  return listings;
}
