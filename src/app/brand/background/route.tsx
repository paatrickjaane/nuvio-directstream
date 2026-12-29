import { ImageResponse } from "next/og";

export const runtime = "edge";

/** Brown/gold title background as PNG for mobile clients. */
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#141210",
          color: "#c9a45c",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 300 }}>
          D<div style={{ color: "#dcbc7d", fontSize: 130, marginLeft: -24 }}>▶</div>
        </div>
        <div style={{ color: "#f5efe4", fontSize: 52 }}>DirectStream</div>
      </div>
    ),
    { width: 1280, height: 720 },
  );
}
