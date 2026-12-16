import { format } from "date-fns";

export interface EventTicketType {
  id: string;
  name: string;
  price_ngn: number;
  total_quantity: number;
  reserved_quantity?: number;
  sold_quantity?: number;
  max_per_customer?: number;
  sales_start_at?: string | null;
  sales_end_at?: string | null;
}

export type EventPriceFilter = "any" | "free" | "paid";
export type EventDateFilter = "any" | "today" | "tomorrow" | "weekend" | "month";

export interface EventOrganizerSummary {
  business_name: string;
  contact_email: string;
  phone: string | null;
  verification_status: string;
}

export interface EventItem {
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
  latitude: string | null;
  longitude: string | null;
  status: string;
  is_featured: boolean;
  organizer_id?: string;
  ticket_types: EventTicketType[];
  organizers?: EventOrganizerSummary | null;
}

export interface VenueSummary {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  address: string;
  city: string;
  capacity: number;
  eventCount: number;
}

export const DEMO_CATEGORIES = [
  "Music",
  "Festival",
  "Technology",
  "Food & Drink",
  "Business",
  "Networking",
  "Arts",
  "Sports",
] as const;

export const DEMO_VENUES: VenueSummary[] = [
  {
    id: "venue-1",
    name: "Eko Convention Center",
    slug: "eko-convention-center",
    image: "/images/afrobeats-festival.png",
    address: "Plot 1415, Adetokunbo Ademola St, Victoria Island",
    city: "Lagos",
    capacity: 5000,
    eventCount: 24,
  },
  {
    id: "venue-2",
    name: "Landmark Event Centre",
    slug: "landmark-event-centre",
    image: "/images/lagos-rooftop.png",
    address: "Water Corporation Rd, Victoria Island",
    city: "Lagos",
    capacity: 3000,
    eventCount: 18,
  },
  {
    id: "venue-3",
    name: "Lagos Oriental Hotel",
    slug: "lagos-oriental-hotel",
    image: "/images/detty-december-stage.png",
    address: "3 Lekki Rd, Lekki Phase 1",
    city: "Lagos",
    capacity: 2000,
    eventCount: 15,
  },
  {
    id: "venue-4",
    name: "Five Cowries Terminal",
    slug: "five-cowries-terminal",
    image: "/images/lagos-cruise.png",
    address: "Falomo, Ikoyi",
    city: "Lagos",
    capacity: 800,
    eventCount: 12,
  },
  {
    id: "venue-5",
    name: "Sky Restaurant & Lounge",
    slug: "sky-restaurant-lounge",
    image: "/images/lagos-rooftop.png",
    address: "12A Adeola Odeku St, Victoria Island",
    city: "Lagos",
    capacity: 300,
    eventCount: 8,
  },
  {
    id: "venue-6",
    name: "CcHub",
    slug: "cchub",
    image: null,
    address: "294 Herbert Macaulay Way, Yaba",
    city: "Lagos",
    capacity: 200,
    eventCount: 30,
  },
];

export function getMinTicketPrice(ticketTypes: EventTicketType[]): number {
  if (ticketTypes.length === 0) return 0;
  return Math.min(...ticketTypes.map((t) => t.price_ngn));
}

export function hasPaidTickets(ticketTypes: EventTicketType[]): boolean {
  return ticketTypes.some((t) => t.price_ngn > 0);
}

export function matchesEventPriceFilter(
  ticketTypes: EventTicketType[],
  filter: EventPriceFilter,
): boolean {
  if (filter === "any") return true;
  return ticketTypes.some((ticket) =>
    filter === "free" ? ticket.price_ngn === 0 : ticket.price_ngn > 0,
  );
}

export function matchesEventDateFilter(
  startsAt: string,
  filter: EventDateFilter,
  now = new Date(),
): boolean {
  if (filter === "any") return true;

  const eventDate = new Date(startsAt);
  if (Number.isNaN(eventDate.getTime())) return false;

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (filter === "today") return eventDate >= today && eventDate < tomorrow;
  if (filter === "tomorrow") {
    const dayAfterTomorrow = new Date(tomorrow);
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);
    return eventDate >= tomorrow && eventDate < dayAfterTomorrow;
  }
  if (filter === "month") {
    return eventDate.getMonth() === now.getMonth() && eventDate.getFullYear() === now.getFullYear();
  }

  const dayOfWeek = today.getDay();
  const daysUntilSaturday = (6 - dayOfWeek + 7) % 7;
  const weekendStart = new Date(today);
  weekendStart.setDate(weekendStart.getDate() + (dayOfWeek === 0 ? -1 : daysUntilSaturday));
  const nextMonday = new Date(weekendStart);
  nextMonday.setDate(nextMonday.getDate() + 2);
  return eventDate >= weekendStart && eventDate < nextMonday;
}

export function formatEventPrice(ticketTypes: EventTicketType[]): string {
  if (ticketTypes.length === 0) return "Tickets TBA";
  const minPrice = getMinTicketPrice(ticketTypes);
  if (minPrice === 0 && !hasPaidTickets(ticketTypes)) return "Free";
  if (minPrice === 0) return "Free – Paid";
  return `From ₦${minPrice.toLocaleString()}`;
}

export function formatEventDateLine(startsAt: string, endsAt?: string | null): string {
  const start = new Date(startsAt);
  const startText = format(start, "EEE, MMM d · h:mm a");
  if (!endsAt) return startText;
  const end = new Date(endsAt);
  if (start.toDateString() === end.toDateString()) {
    return startText;
  }
  return `${format(start, "EEE, MMM d")} – ${format(end, "MMM d")}`;
}

export function getAvailableTicketCount(ticket: EventTicketType): number {
  const reserved = ticket.reserved_quantity ?? 0;
  const sold = ticket.sold_quantity ?? 0;
  return Math.max(0, ticket.total_quantity - reserved - sold);
}
