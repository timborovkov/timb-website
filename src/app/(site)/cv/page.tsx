import type { Metadata } from "next";
import Link from "next/link";
import {
  AWARDS,
  CV_SUMMARY,
  EDUCATION,
  EMAIL,
  EXPERIENCE,
  INTERESTS,
  SITE,
  SKILLS,
} from "@/lib/constants";
import { SITE_URL } from "@/lib/site";

const description =
  "CV of Tim Borovkov, software engineer and founder in Helsinki: experience at Tecci and UpCharge, skills, education, and hackathon wins.";

export const metadata: Metadata = {
  title: "CV",
  description,
  alternates: { canonical: `${SITE_URL}/cv` },
  openGraph: { title: "CV | Tim Borovkov", description, url: `${SITE_URL}/cv` },
};

/** A CV row: when on the left, what on the right. Stacks on small screens. */
function Row({ when, children }: { when?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-1 border-t border-rule py-5 sm:grid-cols-[8.5rem_1fr]">
      <p className="text-sm leading-[1.75rem] text-muted">{when}</p>
      <div>{children}</div>
    </div>
  );
}

export default function CvPage() {
  return (
    <>
      <h1 className="page-title">{SITE.name}</h1>
      <p className="mt-2 text-muted">
        Helsinki, Finland. <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <p className="mt-6">{CV_SUMMARY}</p>

      <section className="mt-12" aria-labelledby="cv-experience">
        <h2 id="cv-experience" className="section-title mb-4">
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

      <section className="mt-12" aria-labelledby="cv-skills">
        <h2 id="cv-skills" className="section-title mb-4">
          Skills
        </h2>
        {SKILLS.map((skill) => (
          <Row key={skill.area} when={skill.area}>
            <p>{skill.items}</p>
          </Row>
        ))}
      </section>

      <section className="mt-12" aria-labelledby="cv-education">
        <h2 id="cv-education" className="section-title mb-4">
          Education
        </h2>
        {EDUCATION.map((entry) => (
          <Row key={entry.school} when={entry.period}>
            <h3 className="text-[1.0625rem]">{entry.school}</h3>
            {entry.detail && <p>{entry.detail}</p>}
          </Row>
        ))}
      </section>

      <section className="mt-12" aria-labelledby="cv-awards">
        <h2 id="cv-awards" className="section-title mb-4">
          Hackathons
        </h2>
        {AWARDS.map((award) => (
          <Row key={award.event} when={award.year}>
            <h3 className="text-[1.0625rem]">
              {award.title},{" "}
              {award.url ? (
                <a href={award.url} target="_blank" rel="noopener noreferrer">
                  {award.event}
                </a>
              ) : (
                award.event
              )}
            </h3>
            <p className="mt-1">{award.description}</p>
          </Row>
        ))}
      </section>

      <section className="mt-12" aria-labelledby="cv-interests">
        <h2 id="cv-interests" className="section-title mb-4">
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
