import type { Metadata } from "next";
import Link from "next/link";

import { profile, experience, competencies, achievements, work } from "../../content/profile";
import { editorialMetadata } from "../../lib/site-metadata";
import { PrintButton } from "./print-button";

export const metadata: Metadata = {
  ...editorialMetadata(
    "/resume",
    "Résumé | Otshepeng Setuke",
    "Public professional résumé for Otshepeng Setuke.",
  ),
  authors: [{ name: profile.name }],
  robots: { index: false, follow: false },
};

export default function ResumePage() {
  return (
    <main className="resume-page">
      <nav className="resume-actions" aria-label="Résumé actions">
        <Link href="/" className="secondary">
          Back to portfolio
        </Link>
        <a
          className="primary"
          href="/resume/Otshepeng-Setuke-Resume.pdf"
          download
        >
          Download résumé PDF
        </a>
        <PrintButton />
      </nav>

      <article className="resume-document">
        <header className="resume-header">
          <p className="eyebrow">{profile.tagline}</p>
          <h1>{profile.name}</h1>
          <p className="resume-contact">
            {profile.role} · {profile.location}
          </p>
          <p className="resume-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span aria-hidden="true"> · </span>
            <a href={profile.linkedin}>LinkedIn</a>
            <span aria-hidden="true"> · </span>
            <a href={profile.github}>GitHub</a>
          </p>
        </header>

        <section>
          <h2>Professional summary</h2>
          <p>{profile.summary}</p>
          <p>
            Combines full-stack development with product delivery, requirements
            analysis, quality assurance and stakeholder enablement. Strongest
            in PHP, Laravel, Livewire and Filament, with experience in React,
            Next.js, JavaScript, TypeScript, AWS and relational databases.
          </p>
        </section>

        <section>
          <h2>Selected achievements</h2>
          <ul className="resume-achievements">
            {achievements.map((achievement) => (
              <li key={achievement.id}>
                <strong>{achievement.value} {achievement.label}.</strong>{" "}
                {achievement.detail}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Professional experience</h2>
          {experience.map((entry) => (
            <article className="resume-role" key={entry.id}>
              <div className="resume-role-heading">
                <h3>{entry.title}</h3>
                <span>{entry.period}</span>
              </div>
              <p className="resume-employer">{entry.organization}</p>
              <p>{entry.description}</p>
              <ul>
                {entry.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section>
          <h2>Independent engineering</h2>
          {work.filter(entry => !entry.featured).map(entry => (
            <article className="resume-role" key={entry.id}>
              <h3>{entry.title}</h3>
              <p>{entry.category} — {entry.description}</p>
              <ul>{entry.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
            </article>
          ))}
        </section>

        <section>
          <h2>Technical capabilities</h2>
          <dl className="resume-skills">
            {competencies.map((capability) => (
              <div key={capability.id}>
                <dt>{capability.title}</dt>
                <dd>
                  {capability.technologies.join(", ")}
                  {capability.context ? `; ${capability.context}` : ""}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Certification and education</h2>
          <p>
            AWS Certified Cloud Practitioner (CLF-C02), Amazon Web Services,
            issued July 2025.
          </p>
          <p>
            Certificate in Software Engineering, CodeSpace Academy, awarded
            January 2024 (course completed December 2023).
          </p>
          <p>
            CodeSpace Academy software engineering learnership, Jan–Dec 2023.
          </p>
        </section>
      </article>
    </main>
  );
}
