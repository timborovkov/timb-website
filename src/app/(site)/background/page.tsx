import type { Metadata } from "next";
import Link from "next/link";
import {
  BACKGROUND_SUMMARY,
  EDUCATION,
  EXPERIENCE,
  HACKATHONS,
  INTERESTS,
  SKILLS,
} from "@/lib/constants";
import { SITE_URL } from "@/lib/site";

const description =
  "Where Tim Borovkov has worked and what he has founded: Tecci, UpCharge, earlier roles, education, and hackathons.";

export const metadata: Metadata = {
  title: "Background",
  description,
  alternates: { canonical: `${SITE_URL}/background` },
  openGraph: { title: "Background | Tim Borovkov", description, url: `${SITE_URL}/background` },
};

/** A timeline row: when on the left, what on the right. Stacks on small screens. */
function Row({ when, children }: { when?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-1 border-t border-rule py-5 sm:grid-cols-[8.5rem_1fr]">
      <p className="text-sm leading-[1.75rem] text-muted">{when}</p>
      <div>{children}</div>
    </div>
  );
}

export default function BackgroundPage() {
  return (
    <>
      <h1 className="page-title">Background</h1>
      <p className="lede mt-4">{BACKGROUND_SUMMARY}</p>

      <section className="mt-12" aria-labelledby="background-experience">
        <h2 id="background-experience" className="section-title mb-4">
          Experience
        </h2>
        {EXPERIENCE.map((role) => (
          <Row key={role.organisation} when={role.period}>
            <h3 className="text-[1.0625rem]">
              {role.title},{" "}
              {role.url ? (
                <a href={role.url} target="_blank" rel="noopener noreferrer">
                  {role.organisation}
                </a>
              ) : (
                role.organisation
              )}
            </h3>
            {role.location && <p className="text-sm text-muted">{role.location}</p>}
            {role.paragraphs.length > 0 && (
              <div className="mt-2 space-y-3">
                {role.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}
          </Row>
        ))}
      </section>

      <section className="mt-12" aria-labelledby="background-skills">
        <h2 id="background-skills" className="section-title mb-4">
          Skills
        </h2>
        {SKILLS.map((skill) => (
          <Row key={skill.area} when={skill.area}>
            <p>{skill.items}</p>
          </Row>
        ))}
      </section>

      <section className="mt-12" aria-labelledby="background-education">
        <h2 id="background-education" className="section-title mb-4">
          Education
        </h2>
        {EDUCATION.map((entry) => (
          <Row key={entry.school} when={entry.period}>
            <h3 className="text-[1.0625rem]">{entry.school}</h3>
            {entry.detail && <p>{entry.detail}</p>}
          </Row>
        ))}
      </section>

      <section className="mt-12" aria-labelledby="background-hackathons">
        <h2 id="background-hackathons" className="section-title mb-4">
          Hackathon results
        </h2>
        {HACKATHONS.map((hackathon) => (
          <Row key={hackathon.event} when={hackathon.year}>
            <h3 className="text-[1.0625rem]">
              {hackathon.result}, {hackathon.event}
            </h3>
            <p className="text-sm text-muted">
              {hackathon.city}
              {hackathon.project && (
                <>
                  , with{" "}
                  {hackathon.url ? (
                    <a href={hackathon.url} target="_blank" rel="noopener noreferrer">
                      {hackathon.project}
                    </a>
                  ) : (
                    hackathon.project
                  )}
                </>
              )}
            </p>
          </Row>
        ))}
      </section>

      <section className="mt-12" aria-labelledby="background-interests">
        <h2 id="background-interests" className="section-title mb-4">
          Outside work
        </h2>
        <p>{INTERESTS.join(", ")}.</p>
      </section>

      <p className="no-print mt-12 text-muted">
        Side projects and open source are on the <Link href="/projects">projects</Link> page.
      </p>
    </>
  );
}
