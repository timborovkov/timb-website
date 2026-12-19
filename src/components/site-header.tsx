"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/constants";

export function SiteHeader({ showWriting }: { showWriting: boolean }) {
  const pathname = usePathname();
  const links = [
    { href: "/projects", label: "Projects" },
    ...(showWriting ? [{ href: "/writing", label: "Writing" }] : []),
    { href: "/background", label: "Background" },
  ];

  return (
    <header className="no-print flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pt-8 sm:pt-12">
      <Link
        href="/"
        className="quiet font-bold tracking-tight"
        aria-current={pathname === "/" ? "page" : undefined}
      >
        {SITE.name}
      </Link>
      <nav aria-label="Main">
        <ul className="flex gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="quiet"
                aria-current={
                  pathname === link.href || pathname.startsWith(`${link.href}/`)
                    ? "page"
                    : undefined
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
