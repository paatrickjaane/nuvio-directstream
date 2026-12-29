import { ImageResponse } from "next/og";

export const runtime = "edge";

/** Gold D logo as PNG, so mobile clients that reject SVG still show it. */
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141210",
          color: "#c9a45c",
          fontFamily: "Georgia, serif",
          fontSize: 340,
        }}
      >
        D
        <div style={{ color: "#dcbc7d", fontSize: 150, marginLeft: -30 }}>▶</div>
      </div>
    ),
    { width: 512, height: 512 },
  );
}
