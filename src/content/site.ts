import siteSource from "./site.json";

/**
 * Single source for public URL, SEO defaults, and social preview.
 * Edit values in site.json (Pages CMS). Update `site` in astro.config.mjs when the production domain changes.
 */
export const siteMeta = {
  name: siteSource.name,
  tagline: siteSource.tagline,
  origin: siteSource.origin,
  defaultTitle: siteSource.defaultTitle,
  defaultDescription: siteSource.defaultDescription,
  locale: siteSource.locale,
  twitterHandle: siteSource.twitterHandle,
  contactEmail: siteSource.contactEmail,
} as const;

export const heroImageUrl = siteSource.heroImageUrl;
export const heroVideoUrl = siteSource.heroVideoUrl;

export function absoluteUrl(path: string): string {
  const base = siteMeta.origin.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}
