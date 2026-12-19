"use client";

import type { ReactNode } from "react";
import { trackOutboundClick } from "@/lib/analytics";

/** A link that leaves the site (or opens mail) and reports the click to analytics. */
export function OutboundLink({
  href,
  label,
  type,
  children,
}: {
  href: string;
  label: string;
  type: "email" | "social" | "cal";
  children: ReactNode;
}) {
  const external = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      onClick={() => trackOutboundClick(label, href, type)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer me" } : {})}
    >
      {children}
    </a>
  );
}
