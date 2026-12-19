import { Inter, Schibsted_Grotesk, Space_Grotesk } from "next/font/google";

/** The site's one typeface. */
export const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

/** Used only by the Lineguard research page. */
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

/** Used only by the Workdelta research page. */
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});
