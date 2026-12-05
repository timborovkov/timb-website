import { EMAIL, SITE, SOCIAL_LINKS, TECHNICAL_BACKGROUND } from "./constants";
import { PERSON_ID, SITE_DESCRIPTION, SITE_TITLE, SITE_URL, WEBSITE_ID } from "./site";

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE.name,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en-GB",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.name,
      alternateName: "timborovkov",
      url: SITE_URL,
      description: TECHNICAL_BACKGROUND,
      email: `mailto:${EMAIL}`,
      jobTitle: "Founder & Software Engineer",
      worksFor: { "@type": "Organization", name: "Tecci", url: "https://www.tecci.fi/" },
      sameAs: SOCIAL_LINKS.map((link) => link.href),
      knowsAbout: [
        "TypeScript",
        "Go",
        "Software architecture",
        "Enterprise web applications",
        "AI agents",
        "Data pipelines",
        "Self-hosted infrastructure",
        "Startups",
        "European federalism",
        "Classical liberalism",
      ],
    },
  ],
};

export const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profile`,
  name: SITE_TITLE,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "en-GB",
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
};
