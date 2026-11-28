import { ImageResponse } from "next/og";
import { site } from "@/lib/data";
export const alt = "Mrityunjay Mishra — Great apps. Good energy. Built with care.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#fcfaff", color: "#252039", padding: "64px 80px" }}><div style={{ display: "flex", fontSize: 22, letterSpacing: 3 }}>MRITYUNJAY MISHRA / FLUTTER DEVELOPER</div><div style={{ display: "flex", flexDirection: "column", fontSize: 72, letterSpacing: -5, lineHeight: 1.1 }}><span>Great apps.</span><span style={{ color: "#653be8" }}>Good energy. Built with care.</span></div><div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #dbcef1", paddingTop: 24, fontSize: 22 }}><span>Mobile engineering × Interface design</span><span>{site.location}</span></div></div>, size);
}
