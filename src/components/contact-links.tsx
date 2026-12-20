import { CAL_URL, EMAIL, SOCIAL_LINKS } from "@/lib/constants";
import { OutboundLink } from "./outbound-link";

export function ContactLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-1 ${className}`}>
      <li>
        <OutboundLink href={`mailto:${EMAIL}`} label="Email" type="email">
          {EMAIL}
        </OutboundLink>
      </li>
      <li>
        <OutboundLink href={CAL_URL} label="Schedule a call" type="cal">
          Schedule a call
        </OutboundLink>
      </li>
      {SOCIAL_LINKS.map((link) => (
        <li key={link.label}>
          <OutboundLink href={link.href} label={link.label} type="social">
            {link.label}
          </OutboundLink>
        </li>
      ))}
    </ul>
  );
}
