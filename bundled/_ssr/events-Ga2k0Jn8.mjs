import { t as format } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/events-Ga2k0Jn8.js
var DEMO_CATEGORIES = [
  "Music",
  "Festival",
  "Technology",
  "Food & Drink",
  "Business",
  "Networking",
  "Arts",
  "Sports",
];
var DEMO_VENUES = [
  {
    id: "venue-1",
    name: "Eko Convention Center",
    slug: "eko-convention-center",
    image: "/images/afrobeats-festival.png",
    address: "Plot 1415, Adetokunbo Ademola St, Victoria Island",
    city: "Lagos",
    capacity: 5e3,
    eventCount: 24,
  },
  {
    id: "venue-2",
    name: "Landmark Event Centre",
    slug: "landmark-event-centre",
    image: "/images/lagos-rooftop.png",
    address: "Water Corporation Rd, Victoria Island",
    city: "Lagos",
    capacity: 3e3,
    eventCount: 18,
  },
  {
    id: "venue-3",
    name: "Lagos Oriental Hotel",
    slug: "lagos-oriental-hotel",
    image: "/images/detty-december-stage.png",
    address: "3 Lekki Rd, Lekki Phase 1",
    city: "Lagos",
    capacity: 2e3,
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
function getMinTicketPrice(ticketTypes) {
  if (ticketTypes.length === 0) return 0;
  return Math.min(...ticketTypes.map((t) => t.price_ngn));
}
function hasPaidTickets(ticketTypes) {
  return ticketTypes.some((t) => t.price_ngn > 0);
}
function formatEventPrice(ticketTypes) {
  if (ticketTypes.length === 0) return "Tickets TBA";
  const minPrice = getMinTicketPrice(ticketTypes);
  if (minPrice === 0 && !hasPaidTickets(ticketTypes)) return "Free";
  if (minPrice === 0) return "Free – Paid";
  return `From ₦${minPrice.toLocaleString()}`;
}
function formatEventDateLine(startsAt, endsAt) {
  const start = new Date(startsAt);
  const startText = format(start, "EEE, MMM d · h:mm a");
  if (!endsAt) return startText;
  const end = new Date(endsAt);
  if (start.toDateString() === end.toDateString()) return startText;
  return `${format(start, "EEE, MMM d")} – ${format(end, "MMM d")}`;
}
function getAvailableTicketCount(ticket) {
  const reserved = ticket.reserved_quantity ?? 0;
  const sold = ticket.sold_quantity ?? 0;
  return Math.max(0, ticket.total_quantity - reserved - sold);
}
//#endregion
export {
  getAvailableTicketCount as a,
  formatEventPrice as i,
  DEMO_VENUES as n,
  formatEventDateLine as r,
  DEMO_CATEGORIES as t,
};
