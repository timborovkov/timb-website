import { PERSON_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
export { SITE_URL };
export const PAGE_PATH = "/workdelta";
export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
export const OG_IMAGE_URL = `${PAGE_URL}/opengraph-image`;
export const TWITTER_IMAGE_URL = `${PAGE_URL}/twitter-image`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT =
  "workdelta: Less repetitive admin. More time for your business. AI automation for SMEs with 10–50 staff.";

export const TITLE = "workdelta — AI automation for SMEs with 10–50 staff";
export const DESCRIPTION =
  "Workdelta is Tim Borovkov’s research into AI automation for businesses with 10–50 staff. Share a repetitive workflow in a 20-minute research conversation.";

export const RESEARCH_EMAIL = "tim@timb.dev";
export { CAL_URL } from "@/lib/constants";
export const PHONE_TEL = "+447448094797";

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${PAGE_URL}#webpage`,
  name: TITLE,
  url: PAGE_URL,
  description: DESCRIPTION,
  inLanguage: "en-GB",
  isPartOf: { "@id": WEBSITE_ID },
  author: { "@id": PERSON_ID },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: OG_IMAGE_URL,
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
  },
} as const;
