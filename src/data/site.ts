import { SYSTEMS_DATA } from "./systems.ts";

export const HOLDING_ORIGIN = "https://pomaikai.co";
export const ADVISORS_ORIGIN = "https://advisors.pomaikai.co";

export const BRANDS = {
  marketing: {
    to: "/marketing",
    label: "Maikai Marketing",
    description: "Websites, SEO, Content, Ads, AI, Lead Gen, and more. All the essentials.",
    image: { path: "/headers/growth.jpg", width: 1392, height: 928 },
  },
  coaching: {
    to: "/coaching",
    label: "Collective Coaching",
    description: "Group sessions, 1:1, private calls, strategic guidance.",
    image: { path: "/headers/leadership.jpg", width: 1620, height: 1080 },
  },
  funding: {
    to: "/funding",
    label: "Abundance Funding Solutions",
    description: "0% APR funding, business loans and LOCs, credit optimization, banking relationships, capital strategy, wealth architecture.",
    image: { path: "/headers/capital.jpg", width: 1620, height: 1080 },
  },
  university: {
    to: "/university",
    label: "Universal University",
    description: "Courses, workshops, templates, advisory, community. Everything necessary to support your growth.",
    image: { path: "/headers/institute.jpg", width: 1620, height: 1080 },
  },
  advisors: {
    to: "/advisors",
    label: "Akamai Advisors",
    description: "Private advisory. Strategic partnerships. Deal flow. Investment opportunities. Immeasurable growth. Wealth architecture.",
    image: { path: "/headers/collective.jpg", width: 1620, height: 1080 },
  },
};

const DEFAULT_IMAGE = { path: "/og-image.png", width: 1200, height: 630 };

export const PARTNERSHIPS = {
  to: "/partnerships",
  label: "Partnerships",
  description: "Three tiers. One ecosystem. All customized.",
  image: DEFAULT_IMAGE,
};

export const SITE_PAGES = [...Object.values(BRANDS), PARTNERSHIPS];
export const BRAND_NAMES = Object.values(BRANDS).map(({ label }) => label).join(" · ");

export const SYSTEM_PAGES = Object.values(SYSTEMS_DATA).map(({ slug, name, pitch }) => ({
  to: `${BRANDS.marketing.to}/systems/${slug}`,
  label: name,
  description: pitch,
  image: BRANDS.marketing.image,
}));

export function holdingMetadata(pathname: string, shareOrigin = HOLDING_ORIGIN) {
  const page = [...SITE_PAGES, ...SYSTEM_PAGES].find(({ to }) => to === pathname.replace(/\/$/, ""));
  const siteName = "Pomaika'i Co";
  const title = page ? `${page.label} | ${siteName}` : `${siteName} — Build Your Business. Build Abundance.`;
  const description = page?.description
    ?? "Pomaika'i Co — the all-in-one ecosystem for founders ready to scale with strategy, systems, and support. Built in Hawai'i.";
  const shareDescription = page?.description
    ?? `The all-in-one ecosystem for founders. ${BRAND_NAMES}.`;
  const pagePath = page?.to ?? "/";
  const canonical = HOLDING_ORIGIN + pagePath;
  const image = page?.image ?? DEFAULT_IMAGE;

  return {
    title,
    canonical,
    meta: {
      description,
      "og:title": title,
      "og:description": shareDescription,
      "og:type": "website",
      "og:url": shareOrigin + pagePath,
      "og:site_name": siteName,
      "og:image": shareOrigin + image.path,
      "og:image:type": image.path.endsWith(".jpg") ? "image/jpeg" : "image/png",
      "og:image:width": String(image.width),
      "og:image:height": String(image.height),
      "twitter:card": "summary_large_image",
      "twitter:title": title,
      "twitter:description": shareDescription,
      "twitter:image": shareOrigin + image.path,
    },
  };
}
