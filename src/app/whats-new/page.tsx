import { WHATS_NEW } from "@/lib/whats-new";

export const dynamic = "force-dynamic";

export default function WhatsNewPage() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "64px 24px", color: "#f5efe4" }}>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: 44, fontWeight: 500, margin: "0 0 8px" }}>
        What&apos;s new
      </h1>
      <p style={{ color: "#b8ab94", margin: "0 0 40px" }}>DirectStream updates, newest first.</p>
      {WHATS_NEW.map((entry) => (
        <article
          key={entry.title}
          style={{ borderTop: "1px solid #2b251c", padding: "24px 0" }}
        >
          <p style={{ color: "#c9a45c", fontSize: 13, margin: "0 0 6px" }}>{entry.date}</p>
          <h2 style={{ fontSize: 20, margin: "0 0 8px" }}>{entry.title}</h2>
          <p style={{ color: "#b8ab94", lineHeight: 1.6, margin: 0 }}>{entry.detail}</p>
        </article>
      ))}
    </main>
  );
}
