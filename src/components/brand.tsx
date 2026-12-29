import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

export function Logo({
  size = 40,
  showWordmark = true,
  href = "/",
  tagline = "direct links, your library",
}: {
  size?: number;
  showWordmark?: boolean;
  href?: string | null;
  tagline?: string;
}) {
  const mark = (
    <span className="flex min-w-0 items-center gap-3">
      <span
        className="relative grid shrink-0 place-items-center overflow-hidden rounded-[14px] border border-white/15 bg-ink-900 shadow-blue-glow"
        style={{ width: size, height: size }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="data:image/webp;base64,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"
          alt=""
          width={size}
          height={size}
          className="h-full w-full object-cover"
        />
      </span>
      {showWordmark ? (
        <span className="min-w-0">
          <span className="block truncate text-[15px] font-semibold leading-5 tracking-tight text-mist-100">
            {APP_NAME}
          </span>
          <span className="hidden truncate text-[11px] font-medium uppercase tracking-[0.18em] text-mist-400 sm:block">
            {tagline}
          </span>
        </span>
      ) : null}
    </span>
  );

  if (!href) return mark;
  return (
    <Link href={href} className="rounded-2xl transition hover:opacity-90">
      {mark}
    </Link>
  );
}

export function SiteBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="panel-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div className="absolute -left-48 -top-64 h-[34rem] w-[34rem] rounded-full bg-electric-500/12 blur-[130px]" />
      <div className="absolute -right-40 top-32 h-[28rem] w-[28rem] rounded-full bg-ember-500/8 blur-[140px]" />
      <div className="absolute bottom-[-18rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-electric-700/10 blur-[150px]" />
    </div>
  );
}

export function WordmarkLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-electric-200 transition hover:text-white"
    >
      {children}
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}
