import { PERSON_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
export { SITE_URL };
export const PAGE_PATH = "/lineguard";
export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
export const OG_IMAGE_URL = `${PAGE_URL}/opengraph-image`;
export const TWITTER_IMAGE_URL = `${PAGE_URL}/twitter-image`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT =
  "Lineguard: Every carrier invoice, checked line by line. An early project by Tim Borovkov.";

export const TITLE = "Lineguard: how brokers check carrier invoices";
export const DESCRIPTION =
  "Lineguard is Tim Borovkov’s research into carrier invoice checks at US freight brokerages. Help shape an early tool; there’s nothing to buy.";

export const PHONE_DISPLAY = "+44 7448094797";
export const PHONE_TEL = "+447448094797";
export const THEME_COLOR = "#0B1F33";

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${PAGE_URL}#webpage`,
  name: TITLE,
  url: PAGE_URL,
  description: DESCRIPTION,
  inLanguage: "en-US",
  isPartOf: { "@id": WEBSITE_ID },
  author: { "@id": PERSON_ID },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: OG_IMAGE_URL,
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
  },
} as const;
