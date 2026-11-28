import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, Jost } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";
import { siteUrl } from "@/lib/site-url";

const sans = Inter_Tight({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
const display = Jost({ variable: "--font-display", subsets: ["latin"], display: "swap" });

/** Applies the saved theme before first paint so there is no flash. */
const themeScript = `document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  icons: { icon: "/icon.svg" },
  title: {
    default: `${site.name} — Flutter Developer & UI/UX Designer`,
    template: `%s — ${site.name}`,
  },
  description: site.tagline,
  keywords: [
    "Flutter Developer",
    "Dart",
    "Full Stack Developer",
    "UI/UX Designer",
    "Mobile App Developer",
    site.name,
  ],
  authors: [{ name: site.name }],
  openGraph: {
    siteName: `${site.name} — Portfolio`,
    ...(siteUrl ? { url: siteUrl } : {}),
    title: `${site.name} — Flutter Developer`,
    description: site.tagline,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Flutter Developer`,
    description: site.tagline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0c0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${display.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
