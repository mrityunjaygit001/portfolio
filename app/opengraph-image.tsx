import { ImageResponse } from "next/og";
import { site } from "@/lib/data";
export const alt = "Mrityunjay Mishra — Great apps. Good energy. Built with care.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "radial-gradient(circle at 15% 10%, #4c1d95 0%, transparent 50%), radial-gradient(circle at 90% 90%, #9d174d 0%, transparent 45%), #08070f", color: "#f5f3ff", padding: "64px 80px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 28 }}><div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 64, height: 64, borderRadius: 18, background: "linear-gradient(135deg, #8b5cf6, #e879f9, #fb923c)", fontSize: 24, fontWeight: 700 }}>MM</div>{site.name}</div>
    <div style={{ display: "flex", flexDirection: "column", fontSize: 80, letterSpacing: -4, lineHeight: 1.05 }}><span>Great apps.</span><span style={{ color: "#e879f9" }}>Good energy.</span><span>Built with care.</span></div>
    <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #ffffff22", paddingTop: 24, fontSize: 24, color: "#a9a3c4" }}><span>Flutter Developer × UI/UX Designer</span><span>{site.location}</span></div>
  </div>, size);
}
