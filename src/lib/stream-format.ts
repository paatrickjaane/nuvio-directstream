import type { AddonStream } from "@/lib/addon/builders";
import { formatBytes } from "@/lib/format";

export const STREAM_FORMATS = ["default", "quality-first", "size-first", "language-first", "compact"] as const;
export type StreamFormat = (typeof STREAM_FORMATS)[number];

export function formatStreamTitle(stream: AddonStream, format: string | undefined): string {
  if (!format || format === "default") return stream.title;
  const quality = stream.qualityTags?.[0];
  const language = stream.audioLanguages?.[0];
  const size = stream.behaviorHints?.videoSize;
  const sizeLabel = typeof size === "number" && size > 0 ? formatBytes(size) : null;

  switch (format) {
    case "quality-first":
      return [quality, stream.title].filter(Boolean).join(" · ");
    case "size-first":
      return [sizeLabel, stream.title].filter(Boolean).join(" · ");
    case "language-first":
      return [language, stream.title].filter(Boolean).join(" · ");
    case "compact":
      return [quality, language, sizeLabel].filter(Boolean).join(" · ") || stream.title;
    default:
      return stream.title;
  }
}

export function formatStreams(streams: AddonStream[], format: string | undefined): AddonStream[] {
  if (!format || format === "default") return streams;
  return streams.map((stream) => ({ ...stream, title: formatStreamTitle(stream, format) }));
}
