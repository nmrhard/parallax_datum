export type SiteNavLink = {
  href: string;
  label: string;
};

/** Sections under Product (footer column + subset of primary nav). */
export const navProductLinks: SiteNavLink[] = [
  { href: "#platform", label: "Platform" },
  { href: "#aerial", label: "Aerial" },
];

/** Main header navigation. */
export const navPrimaryLinks: SiteNavLink[] = [
  ...navProductLinks,
  { href: "#contact", label: "Contact" },
];

/** Footer company column (placeholders until real routes exist). */
export const navCompanyLinks: SiteNavLink[] = [
  { href: "#contact", label: "Careers" },
  { href: "#contact", label: "Privacy" },
];
