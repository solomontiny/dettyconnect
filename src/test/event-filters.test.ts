import { describe, expect, it } from "vitest";
import {
  matchesEventDateFilter,
  matchesEventPriceFilter,
  type EventTicketType,
} from "@/lib/events";

describe("homepage event filters", () => {
  it("matches free and paid ticket types without treating missing prices as free", () => {
    const freeTicket: EventTicketType = {
      id: "free",
      name: "Free entry",
      price_ngn: 0,
      total_quantity: 20,
    };
    const paidTicket: EventTicketType = {
      id: "paid",
      name: "General admission",
      price_ngn: 5000,
      total_quantity: 50,
    };

    expect(matchesEventPriceFilter([], "any")).toBe(true);
    expect(matchesEventPriceFilter([], "free")).toBe(false);
    expect(matchesEventPriceFilter([freeTicket], "free")).toBe(true);
    expect(matchesEventPriceFilter([freeTicket], "paid")).toBe(false);
    expect(matchesEventPriceFilter([freeTicket, paidTicket], "paid")).toBe(true);
  });

  it("matches local dates and the upcoming weekend", () => {
    const now = new Date(2026, 2, 16, 12);
    const eventOn = (offset: number) => {
      const eventDate = new Date(now);
      eventDate.setDate(eventDate.getDate() + offset);
      return eventDate.toISOString();
    };

    expect(matchesEventDateFilter(eventOn(0), "today", now)).toBe(true);
    expect(matchesEventDateFilter(eventOn(1), "tomorrow", now)).toBe(true);
    expect(matchesEventDateFilter(eventOn(5), "weekend", now)).toBe(true);
    expect(matchesEventDateFilter(eventOn(6), "weekend", now)).toBe(true);
    expect(matchesEventDateFilter(eventOn(7), "weekend", now)).toBe(false);
    expect(matchesEventDateFilter(eventOn(5), "month", now)).toBe(true);
    expect(matchesEventDateFilter(eventOn(16), "month", now)).toBe(false);
    expect(matchesEventDateFilter("not-a-date", "today", now)).toBe(false);

    const sunday = new Date(2026, 2, 22, 12);
    const followingMonday = new Date(2026, 2, 23, 12);
    expect(matchesEventDateFilter(sunday.toISOString(), "weekend", sunday)).toBe(true);
    expect(matchesEventDateFilter(followingMonday.toISOString(), "weekend", sunday)).toBe(false);
  });
});
