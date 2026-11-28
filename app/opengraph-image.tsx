import { ImageResponse } from "next/og";
import { site } from "@/lib/data";
export const alt = "Mrityunjay Mishra — Great apps. Good energy. Built with care.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#efebe3", color: "#141414", padding: "56px 64px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, borderBottom: "2px solid #141414", paddingBottom: 18 }}><span>PORTFOLIO — FLUTTER / UI·UX</span><span>{site.location.toUpperCase()}</span></div>
    <div style={{ display: "flex", flexDirection: "column", fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: .9 }}><span>MRITYUNJAY</span><span style={{ display: "flex" }}>MISHRA<span style={{ color: "#ff4f00" }}>*</span></span></div>
    <div style={{ display: "flex", fontSize: 30 }}>Great apps. Good energy. Built with care.</div>
  </div>, size);
}
