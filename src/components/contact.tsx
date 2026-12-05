"use client";

import { trackOutboundClick } from "@/lib/analytics";
import { CAL_URL, EMAIL, SOCIAL_LINKS } from "@/lib/constants";
import { SectionWrapper } from "./section-wrapper";
import { SocialIcon } from "./social-icon";

export function Contact() {
  return (
    <SectionWrapper id="contact" className="section-rule mx-auto max-w-6xl px-6 py-24 sm:py-36">
      <h2 className="section-title max-w-4xl">Have something worth building?</h2>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
        Always happy to hear from founders, builders, collaborators, and anyone curious about tech,
        startups, or European politics. Email is fastest.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={`mailto:${EMAIL}`}
          onClick={() => trackOutboundClick("Email", `mailto:${EMAIL}`, "email")}
          className="inline-flex min-h-12 items-center bg-accent px-6 py-3 font-semibold text-neutral-950 transition-colors hover:bg-foreground"
        >
          {EMAIL}
        </a>
        <a
          href={CAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackOutboundClick("Schedule a call (CTA)", CAL_URL, "cal")}
          className="text-link inline-flex min-h-12 items-center text-sm text-muted transition-colors hover:text-accent"
        >
          Schedule a call
        </a>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {SOCIAL_LINKS.map((link) => (
          <SocialIcon key={link.label} icon={link.icon} href={link.href} label={link.label} />
        ))}
      </div>
    </SectionWrapper>
  );
}
