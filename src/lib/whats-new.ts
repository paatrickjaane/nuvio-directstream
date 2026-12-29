export interface WhatsNewEntry {
  date: string;
  title: string;
  detail: string;
}

export const WHATS_NEW: WhatsNewEntry[] = [
  {
    date: "2026-12-29",
    title: "Profiles, filters, catalogs hub",
    detail:
      "Stored profiles with per-profile manifest URLs, quality/language/CAM/size filters, hidden catalogs and stream format presets.",
  },
  {
    date: "2026-12-29",
    title: "Brown and gold configurator",
    detail: "Configure hub redesign with the gold D logo, matching the public install page.",
  },
  {
    date: "2026-12-29",
    title: "Public install page",
    detail: "Anyone can add the shared read-only public catalog from the GitHub Pages install page.",
  },
];
