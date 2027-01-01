import type { Metadata } from "next";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { schibsted } from "@/lib/fonts";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";
import { siteJsonLd } from "@/lib/structured-data";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Tim Borovkov",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Tim Borovkov",
  authors: [{ name: "Tim Borovkov", url: SITE_URL }],
  creator: "Tim Borovkov",
  publisher: "Tim Borovkov",
  keywords: [
    "Tim Borovkov",
    "timb.dev",
    "Borovkov",
    "founder",
    "software engineer",
    "European federalist",
    "classical liberal",
    "Tecci",
    "Vernix",
    "IRMIN",
    "Helsinki",
    "Tallinn",
    "Estonia",
    "Finland",
    "Europe",
    "TypeScript",
    "Next.js",
    "Go",
    "Rust",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Tim Borovkov",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_GB",
    firstName: "Tim",
    lastName: "Borovkov",
    username: "timborovkov",
  },
  twitter: {
    card: "summary_large_image",
    site: "@timborovkov",
    creator: "@timborovkov",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: SITE_URL,
    types: {
      "text/markdown": `${SITE_URL}/index.md`,
      "application/rss+xml": `${SITE_URL}/writing/feed.xml`,
    },
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${schibsted.variable} antialiased`}>
      <body>
        {GA_ID && (
          <Script id="ga-consent-default" strategy="beforeInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'granted'
});`}
          </Script>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
