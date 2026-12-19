import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Tim Borovkov, founder and software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "space-between",
        padding: "80px",
        background: "#0033a0",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: "-0.03em" }}>Tim Borovkov</div>
        <div style={{ fontSize: 42, marginTop: 20, color: "#d6defa" }}>
          Founder and software engineer
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 32 }}>
        <div style={{ width: 56, height: 8, background: "#ffcc00", marginRight: 20 }} />
        timb.dev
      </div>
    </div>,
    { ...size },
  );
}
