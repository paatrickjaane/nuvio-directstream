import { detectSourceQualityTags } from "@/lib/source-quality-tags";
import { detectReleaseLanguageHints } from "@/lib/source-language-hints";
import type { LinkRow, ProfileSettings } from "@/lib/types";

const CAM_RE = /\b(?:cam|hdcam|hdts|telesync|ts|scr|screener|dvdscr|workprint)\b/i;

const QUALITY_BUCKETS: Record<string, string[]> = {
  "2160p": ["2160p", "4k", "uhd", "4320p", "8k"],
  "1080p": ["1080p", "fhd", "1440p", "2k"],
  "720p": ["720p", "hd"],
  "480p": ["480p", "576p", "sd"],
  "360p": ["360p", "240p"],
};

function linkText(link: LinkRow): Array<string | null> {
  return [link.displayName, link.filename, link.originalUrl];
}

export function qualityBucketOf(link: LinkRow): string | null {
  const slugs = detectSourceQualityTags(linkText(link)).map((tag) => tag.slug);
  for (const [bucket, members] of Object.entries(QUALITY_BUCKETS)) {
    if (slugs.some((slug) => members.includes(slug))) return bucket;
  }
  return null;
}

export function linkPassesFilters(link: LinkRow, settings: ProfileSettings | undefined): boolean {
  if (!settings) return true;
  const text = linkText(link).filter(Boolean).join(" ");

  if (settings.blockCam && CAM_RE.test(text)) return false;
  if (settings.seekableOnly && link.rangeSupported === false) return false;
  if (settings.minSizeBytes != null && link.size != null && link.size < settings.minSizeBytes) return false;
  if (settings.maxSizeBytes != null && link.size != null && link.size > settings.maxSizeBytes) return false;

  if (settings.qualities && settings.qualities.length > 0) {
    const bucket = qualityBucketOf(link);
    if (bucket && !settings.qualities.includes(bucket)) return false;
  }

  if (settings.languages && settings.languages.length > 0) {
    const { audioLanguages } = detectReleaseLanguageHints(linkText(link));
    if (audioLanguages.length > 0 && !audioLanguages.some((lang) => settings.languages!.includes(lang))) {
      return false;
    }
  }

  return true;
}

export function filterLinks(links: LinkRow[], settings: ProfileSettings | undefined): LinkRow[] {
  if (!settings) return links;
  const kept = links.filter((link) => linkPassesFilters(link, settings));
  const preferred = settings.preferredLanguages ?? [];
  if (preferred.length === 0) return kept;
  const rank = (link: LinkRow): number => {
    const { audioLanguages } = detectReleaseLanguageHints(linkText(link));
    const index = preferred.findIndex((lang) => audioLanguages.includes(lang));
    return index === -1 ? preferred.length : index;
  };
  return kept
    .map((link, index) => ({ link, index, rank: rank(link) }))
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map((entry) => entry.link);
}
