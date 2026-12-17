export type AppRoute = '/' | '/formula' | '/company';

export interface PageMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
}

export const PAGE_METADATA: Record<AppRoute, PageMeta> = {
  '/': {
    title: 'KINETIQ — Energy. Strength. Endurance. | Performance Nutrition',
    description:
      'Explore KINETIQ, an unpublished performance nutrition concept designed for active men and women who train, compete, and move every day.',
    ogTitle: 'KINETIQ — Energy. Strength. Endurance.',
    ogDescription:
      'A premium performance nutrition concept for people who train, compete, and live active.',
  },
  '/formula': {
    title: 'Formula & Pending Specifications — KINETIQ Performance Nutrition',
    description:
      'Review the proposed KINETIQ formula structure, pending nutrition facts panel, ingredient placeholders, allergen disclosure plan, and FAQ.',
    ogTitle: 'KINETIQ Formula — Pending Nutrition & Ingredient Specifications',
    ogDescription:
      'Full nutrition facts, ingredient quantities, allergen disclosures, and verified reviews will be published once finalized.',
  },
  '/company': {
    title: 'Company, Media & Legal Disclosures — KINETIQ Performance Nutrition',
    description:
      'Read the KINETIQ brand mission, draft company overview, contact and media inquiry form, press empty state, and legal disclosures.',
    ogTitle: 'KINETIQ Company — Mission, Media Inquiries & Disclosures',
    ogDescription:
      'Learn about the KINETIQ concept, submit a draft inquiry preview, and review privacy, terms, and accessibility disclosures.',
  },
};

export interface NavigateOptions {
  sectionId?: string;
}

// Vite base path: '/' in dev, '/KINETIQ/' on GitHub Pages (see vite.config.ts).
// All routing and link hrefs must stay under this base, otherwise direct
// visits/refreshes to /KINETIQ/formula fall through to Home and pushState
// URLs like /formula leave the deployed site entirely.
const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** Full URL path for a route under the deployed base, e.g. /KINETIQ/formula. */
export function routeHref(route: AppRoute, sectionId?: string): string {
  const path = route === '/' ? BASE_URL : `${BASE_URL}${route.slice(1)}`;
  return sectionId ? `${path}#${sectionId}` : path;
}

/** Strip the deployed base from a browser pathname, e.g. /KINETIQ/formula -> /formula. */
export function stripBase(pathname: string): string {
  if (BASE_URL !== '/') {
    if (pathname === BASE_URL.slice(0, -1)) {
      return '/';
    }
    if (pathname.startsWith(BASE_URL)) {
      return `/${pathname.slice(BASE_URL.length)}`;
    }
  }
  return pathname;
}
