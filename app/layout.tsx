import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";
import { siteUrl } from "@/lib/site-url";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  display: "swap",
});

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
  themeColor: "#fcfaff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body>
        <noscript><style>{`.menu-toggle, .contact-grid form, .film-control { display: none !important; } @media (max-width: 799px) { .navigation { flex-wrap: wrap; padding-block: 16px; } .nav-links { position: static; display: flex; flex-wrap: wrap; width: 100%; padding: 0; box-shadow: none; border: 0; gap: 16px; } .nav-contact { margin: 0; } }`}</style></noscript>
        {children}
      </body>
    </html>
  );
}
