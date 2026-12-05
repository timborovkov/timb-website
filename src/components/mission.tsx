import { MISSION } from "@/lib/constants";
import { SectionWrapper } from "./section-wrapper";

export function Mission() {
  return (
    <SectionWrapper id="mission" className="section-rule mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <h2 className="max-w-4xl text-balance font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-6xl">
        {MISSION.heading}
      </h2>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{MISSION.body}</p>
    </SectionWrapper>
  );
}
