import { describe, expect, it } from "vitest";
import { getFeaturedEvents } from "@/routes/index";

describe("getFeaturedEvents", () => {
  it("should return featured events", async () => {
    const result = await getFeaturedEvents({} as any);
    console.log("Featured events result:", result);
    expect(result).toBeTruthy();
  });
});
