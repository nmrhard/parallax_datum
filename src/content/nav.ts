import navSource from "./nav.json";

export type SiteNavLink = {
  href: string;
  label: string;
};

/** Sections under Product (footer column + subset of primary nav). */
export const navProductLinks: SiteNavLink[] = navSource.productLinks;

/** Main header navigation. */
export const navPrimaryLinks: SiteNavLink[] = [
  ...navSource.productLinks,
  navSource.contactLink,
];

/** Footer company column (placeholders until real routes exist). */
export const navCompanyLinks: SiteNavLink[] = navSource.companyLinks;
