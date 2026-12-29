import { describe, expect, it } from "vitest";
import { filterLinks, linkPassesFilters } from "@/lib/profile-filters";
import type { LinkRow } from "@/lib/types";

function link(displayName: string, patch: Partial<LinkRow> = {}): LinkRow {
  return {
    id: displayName,
    libraryId: "lib",
    originalUrl: "https://example.com/movie.mkv",
    normalizedUrlHash: "hash",
    displayName,
    host: "example.com",
    status: "ready",
    statusDetail: null,
    httpStatus: 200,
    inspectedAt: null,
    size: 1_000_000_000,
    mime: "video/x-matroska",
    rangeSupported: true,
    authRequired: false,
    filename: null,
    finalHost: null,
    encryptedHeaders: null,
    headerCount: 0,
    proxyEnabled: false,
    exposeHeaders: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...patch,
  };
}

describe("profile filters", () => {
  it("blocks CAM releases", () => {
    expect(linkPassesFilters(link("Movie 2026 HDCAM"), { blockCam: true })).toBe(false);
    expect(linkPassesFilters(link("Movie 2026 WEB-DL 1080p"), { blockCam: true })).toBe(true);
  });

  it("filters by quality bucket, unknown passes", () => {
    expect(linkPassesFilters(link("Movie 720p"), { qualities: ["1080p"] })).toBe(false);
    expect(linkPassesFilters(link("Movie 2160p"), { qualities: ["2160p"] })).toBe(true);
    expect(linkPassesFilters(link("Movie"), { qualities: ["1080p"] })).toBe(true);
  });

  it("filters size and seekable", () => {
    expect(linkPassesFilters(link("Movie", { size: 100 }), { minSizeBytes: 1000 })).toBe(false);
    expect(linkPassesFilters(link("Movie", { rangeSupported: false }), { seekableOnly: true })).toBe(false);
  });

  it("filters languages and sorts preferred first", () => {
    const tamil = link("Movie Tamil 1080p");
    const english = link("Movie English 1080p");
    expect(linkPassesFilters(english, { languages: ["Tamil"] })).toBe(false);
    expect(filterLinks([english, tamil], { preferredLanguages: ["Tamil"] })[0]).toBe(tamil);
  });
});
