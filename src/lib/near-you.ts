import type { EventItem } from "@/lib/events";

export type Event = EventItem;

export function normalizeDiscoverRow(row: Record<string, unknown>): Event {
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

export interface NearbyEvent extends Event {
  distance_km?: number | null;
}

export const DISTANCE_OPTIONS = [
  { value: "5", label: "5 km" },
  { value: "10", label: "10 km" },
  { value: "25", label: "25 km" },
  { value: "50", label: "50 km" },
] as const;

export const DATE_FILTER_OPTIONS = [
  { value: "tonight", label: "Tonight" },
  { value: "tomorrow", label: "Tomorrow" },
  { value: "weekend", label: "This Weekend" },
  { value: "upcoming", label: "Upcoming" },
] as const;

export function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}