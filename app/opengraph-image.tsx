import { ImageResponse } from "next/og";

export const alt = "AndriTech — Engineering systems. Building what connects them.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: 80, flexDirection: "column", justifyContent: "center", background: "#0a0a0a", color: "#fafafa", border: "3px solid #262626" }}>
      <div style={{ color: "#4ade80", fontSize: 30, marginBottom: 30 }}>›_ AndriTech</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 68, fontWeight: 700, letterSpacing: -3 }}>
        <span>Engineering systems.</span>
        <span>Building what connects them.</span>
      </div>
      <div style={{ color: "#a1a1aa", fontSize: 26, marginTop: 36 }}>Network · Automation · Software</div>
    </div>,
    size,
  );
}
