import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const alt = `${site.name} — Flutter Developer & UI/UX Designer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "52px 64px", color: "#fff", background: "linear-gradient(180deg, #3f8fa3 0%, #8cc3c8 38%, #f1e2d4 62%, #c9704f 63%, #5b4448 80%, #0a0c0f 100%)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 6, color: "#0b0b0f" }}>
        <span>PORTFOLIO 2026</span>
        <span>{site.location.toUpperCase()}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "center", fontSize: 112, fontWeight: 700, letterSpacing: 30 }}>{site.firstName.toUpperCase()}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 26 }}>
        <span>Flutter Developer &amp; UI/UX Designer</span>
        <span style={{ display: "flex", padding: "12px 26px", borderRadius: 999, background: "#f5c542", color: "#1b1503", fontSize: 22 }}>{site.company}</span>
      </div>
    </div>,
    size,
  );
}
