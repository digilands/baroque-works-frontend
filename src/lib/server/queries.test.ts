import { beforeEach, describe, it, expect, vi } from "vitest";
import { asArray, getServicesFeed } from "@/lib/server/queries";
import { backendGet } from "@/lib/server/backend";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/server/backend", () => ({ backendGet: vi.fn() }));

beforeEach(() => {
  vi.mocked(backendGet).mockReset();
});

describe("asArray envelope normalization", () => {
  const rows = [{ _id: "1" }, { _id: "2" }];

  it("reads the primary key", () => {
    expect(asArray(rows, "categories")).toEqual(rows);
  });

  it("passes bare arrays through", () => {
    expect(asArray(rows, "categories", "items")).toEqual(rows);
  });

  it("falls back to items (backend categories shape)", () => {
    expect(asArray({ success: true, items: rows }, "categories", "items", "data")).toEqual(rows);
  });

  it("falls back to data", () => {
    expect(asArray({ data: rows }, "categories", "items", "data")).toEqual(rows);
  });

  it("returns [] when no key matches", () => {
    expect(asArray({ success: true }, "categories", "items", "data")).toEqual([]);
    expect(asArray(null, "categories")).toEqual([]);
  });
});

describe("getServicesFeed", () => {
  it("forwards coordinates and radius to the geospatial services query", async () => {
    vi.mocked(backendGet).mockResolvedValue({ items: [] } as never);

    await getServicesFeed({
      latitude: 6.5244,
      longitude: 3.3792,
      radius: 25,
    });

    expect(backendGet).toHaveBeenCalledWith(
      "/services?latitude=6.5244&longitude=3.3792&radius=25",
    );
  });
});
