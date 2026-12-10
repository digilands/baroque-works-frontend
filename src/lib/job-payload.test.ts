import { describe, expect, it } from "vitest";
import { buildJobPayload } from "@/lib/job-payload";

const values = {
  title: "  Repair kitchen sink  ",
  description: "  Replace a leaking pipe below the kitchen sink.  ",
  category: "category-123",
  minBudget: "5000",
  maxBudget: "15000",
  urgency: "NORMAL" as const,
};

describe("buildJobPayload", () => {
  it("trims text and converts budgets to numbers", () => {
    const payload = buildJobPayload(
      values,
      { latitude: 6.5244, longitude: 3.3792 },
      [],
    );

    expect(payload).toMatchObject({
      title: "Repair kitchen sink",
      description: "Replace a leaking pipe below the kitchen sink.",
      category: "category-123",
      budget: { min: 5000, max: 15000 },
      urgency: "NORMAL",
    });
  });

  it("sends job coordinates in GeoJSON longitude, latitude order", () => {
    const payload = buildJobPayload(
      values,
      { latitude: 6.5244, longitude: 3.3792 },
      [],
    );

    expect(payload.location.coordinates).toEqual([3.3792, 6.5244]);
  });

  it("uses secure upload URLs for attached photos", () => {
    const payload = buildJobPayload(values, { latitude: 1, longitude: 2 }, [
      {
        url: "http://upload.example/photo.jpg",
        secureUrl: "https://upload.example/photo.jpg",
        publicId: "job-photo",
      },
    ]);

    expect(payload.image).toEqual([
      { url: "https://upload.example/photo.jpg", public_id: "job-photo" },
    ]);
  });
});
