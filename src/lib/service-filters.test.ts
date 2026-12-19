import { describe, expect, it } from "vitest";
import {
  matchesServiceFilters,
  type FeedFilterValues,
} from "@/lib/service-filters";

const noFilters: FeedFilterValues = {
  pricingModel: "",
  minPrice: "",
  maxPrice: "",
  rating: "",
  radius: "",
};

const card = {
  rateType: "fixed",
  priceValue: 15000,
  distanceMeters: 5000,
  profile: { rating: 4.5 },
};

describe("matchesServiceFilters", () => {
  it("keeps a service at the selected radius boundary", () => {
    expect(
      matchesServiceFilters(card, { ...noFilters, radius: "5" }),
    ).toBe(true);
  });

  it("excludes a service outside the selected radius", () => {
    expect(
      matchesServiceFilters(
        { ...card, distanceMeters: 5001 },
        { ...noFilters, radius: "5" },
      ),
    ).toBe(false);
  });

  it("leaves services with no distance metadata to the backend geo filter", () => {
    expect(
      matchesServiceFilters(
        { ...card, distanceMeters: undefined },
        { ...noFilters, radius: "5" },
      ),
    ).toBe(true);
  });
});
