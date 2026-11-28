# Mrityunjay Mishra — Portfolio

A Next.js 16 / React 19 portfolio with a colorful violet, coral, cyan, and lime visual system, prominent projects and skills, an original autoplay UI film, and a dedicated résumé section.

## Run and verify

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
npm run start
npm run test:e2e
```

Initial builds need Google Fonts access for Inter and Space Grotesk. Next.js serves the optimized fonts locally to visitors. Browser tests use installed Google Chrome and start a production server on port 3100 if necessary. A completed build is required. Screenshots are saved under .artifacts/ (ignored by Git).

## Add the résumé later

The résumé section already shows the existing professional profile, experience, skills, and selected projects. Navigation, the hero, and the skills section link to it.

1. Replace the empty public/resume.pdf with the actual document.
2. Set site.resumeUrl in lib/data.ts to "/resume.pdf".
3. Rebuild. View, download, and an expandable embedded PDF reader become available automatically.

Until then, the site shows an honest PDF-coming-soon state and an email request link. No broken PDF link is published.

## UI showreel

- public/media/ui-showreel.webm: locally hosted, original 12-second silent video showing four illustrative mobile UI studies. It is not footage of the original applications.
- public/media/ui-showreel-poster.png: static fallback and reduced-motion image.
- components/UIShowreel.tsx: starts playback when visible, pauses offscreen or in a hidden tab, preserves a visitor's pause choice, and handles reduced-motion preferences and playback errors. Explicit Play remains available if automatic playback is blocked.
- Regenerate both assets with npm run render:showreel. This uses the development-only Playwright installation and headless Chrome; visitors do not run the rendering code.

## Content and SEO

- Identity, projects, tools, employment, and résumé URL: lib/data.ts.
- Project narratives: sections/Projects.tsx. Summaries derive from the supplied descriptions; ownership details and measured outcomes still require the owner's input.
- Static project studies: components/ProjectPreview.tsx. Replace them with verified screenshots when available.
- Contact creates a mailto draft. It does not send email or require a backend.
- Real social and project URLs have not been supplied. Placeholder links and endorsements are not published.
- Set NEXT_PUBLIC_SITE_URL to the real HTTPS origin before the production build. This enables a canonical URL, absolute sharing URLs, and a populated sitemap. Local builds intentionally do not invent a public domain.
- ProfilePage / Person JSON-LD uses only the existing identity, role, employer, and technologies.
- app/opengraph-image.tsx generates the matching social card; app/icon.svg supplies the brand icon. Robots and sitemap routes are included.

## Implementation

Content renders on the server. Navigation, video playback, contact, and the optional game are small client components. Project and toolkit disclosures use native details/summary, and anchor navigation retains normal fragments/history. Core content is immediately visible and remains readable without JavaScript.

Motion is limited to the requested video, a brief entrance, and interaction feedback. Reduced-motion visitors receive a static video poster unless they choose to play. The design has no full-page WebGL/canvas effects, cursor replacements, or scroll interception.

Orb Hunter keeps timed rounds and best-score storage, supports touch and keyboard, provides untimed practice, and tolerates unavailable local storage.

AUDIT.md retains the original implementation review; the color/video/résumé revision supersedes its earlier visual direction and scores.
