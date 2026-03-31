/**
 * Single source for public URL, SEO defaults, and social preview.
 * Update `site` in astro.config.mjs when the production domain changes.
 */
export const siteMeta = {
  name: "Parallax Datum",
  tagline: "AI infrastructure for the physical world",
  /** Match astro.config.mjs `site` (no trailing slash) */
  origin: "https://parallaxdatum.com",
  defaultTitle: "Parallax Datum — From pixels to operational world models",
  defaultDescription:
    "We turn sensor imagery into structured intelligence and simulation-ready digital replicas — at the speed and scale serious operators require.",
  locale: "en_US",
  twitterHandle: "",
  contactEmail: "hello@parallaxdatum.com",
} as const;

export const heroImageUrl =
  "https://images.unsplash.com/photo-1692178572939-a11022053d02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920";

/** Remote demo loop; replace with `/hero.mp4` in public/ for production. */
export const heroVideoUrl =
  "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-traffic-at-night-11-large.mp4";

export function absoluteUrl(path: string): string {
  const base = siteMeta.origin.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}
