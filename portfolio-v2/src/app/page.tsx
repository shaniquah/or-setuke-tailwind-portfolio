import Image from "next/image";
import Link from "next/link";

import { CaseStudyVisual } from "./case-study-visual";
import { ContactForm } from "./contact-form";
import { MobileNavigation } from "./mobile-navigation";
import {
  achievements,
  competencies,
  credentials,
  googleDeveloperAchievements,
  experience,
  profile,
  work,
} from "../content/profile";

const links = [
  ["About", "#about"],
  ["Engineering", "#engineering"],
  ["Work", "#work"],
  ["Credentials", "#credentials"],
  ["Diaries", "/diaries"],
  ["Contact", "#contact"],
] as const;

const credentialMarks = {
  aws: "AWS",
  github: "GH",
} as const;

function CodeSpaceLogo() {
  return (
    <div className="codespace-logo" role="img" aria-label="CodeSpace Academy logo">
      <span>CODE</span>
      <span className="codespace-logo__muted">SP</span>
      <svg aria-hidden="true" focusable="false" viewBox="0 0 143.2 124">
        <polygon
          points="131.2,117.1 12,117.1 0,124 143.2,124"
          fill="#b3b2ab"
        />
        <polygon
          points="71.6,0 0,124 12,117.1 71.6,13.9"
          fill="#ff6a5a"
        />
        <polygon
          points="131.2,117.1 143.2,124 71.6,0 71.6,13.9"
          fill="#15b5ac"
        />
      </svg>
      <span className="codespace-logo__muted">CE</span>
    </div>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <rect fill="#0a66c2" height="24" rx="3" width="24" />
      <path
        d="M6.5 9.2v8.4M6.5 6.4v.1M10.3 17.6v-8.4h3.1v1.2c.6-.9 1.5-1.4 2.7-1.4 2.2 0 3.4 1.4 3.4 3.8v4.8h-3.1v-4.3c0-1.2-.5-1.9-1.5-1.9s-1.6.7-1.6 1.9v4.3z"
        fill="white"
      />
    </svg>
  );
}

function GmailIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path d="M3 18V6" fill="none" stroke="#4285f4" strokeWidth="2.5" />
      <path d="M21 18V6" fill="none" stroke="#34a853" strokeWidth="2.5" />
      <path d="m3 6 9 7 9-7" fill="none" stroke="#ea4335" strokeWidth="2.5" />
      <path d="m3 18 5-4" fill="none" stroke="#fbbc04" strokeWidth="2.5" />
      <path d="m21 18-5-4" fill="none" stroke="#ea4335" strokeWidth="2.5" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <rect
        fill="none"
        height="15"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.8"
        width="20"
        x="2"
        y="4.5"
      />
      <path
        d="m3 6 9 7 9-7"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function Home() {
  const featuredWork = work.filter((entry) => entry.featured);
  const independentWork = work.filter((entry) => !entry.featured);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" href="/" aria-label={`${profile.name} ${profile.role} — home`}>
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </Link>
          <nav aria-label="Main navigation">
            {links.map(([label, href]) =>
              href.startsWith("#") ? (
                <a className="nav-link" key={href} href={href}>
                  {label}
                </a>
              ) : (
                <Link
                  className="nav-link"
                  key={href}
                  href={href}
                  aria-label="Diaries — articles and posts"
                >
                  {label}
                </Link>
              ),
            )}
          </nav>
          <MobileNavigation>
            <summary>
              <span className="menu-icon" aria-hidden="true">
                <span />
                <span />
              </span>
              Menu
            </summary>
            <nav aria-label="Mobile navigation">
              {links.map(([label, href]) =>
                href.startsWith("#") ? (
                  <a className="nav-link" key={href} href={href}>
                    {label}
                  </a>
                ) : (
                  <Link
                    className="nav-link"
                    key={href}
                    href={href}
                    aria-label="Diaries — articles and posts"
                  >
                    {label}
                  </Link>
                ),
              )}
            </nav>
          </MobileNavigation>
        </div>
      </header>

      <main id="main">
        <section className="shell hero" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="eyebrow">{profile.tagline}</p>
            <h1 id="page-title">
              Engineering
              <br />
              <em>beyond the code.</em>
            </h1>
            <p className="hero-positioning">Product Engineer · Full-stack SaaS · Applied AI · AWS Cloud</p>
            <p className="lead">
              Building useful products through thoughtful engineering,
              dependable systems and careful delivery.
            </p>
            <div className="actions">
              <a className="primary" href="#work">
                Explore selected work
              </a>
              <a
                className="secondary"
                href="/resume/Otshepeng-Setuke-Resume.pdf"
                download
              >
                Download résumé
              </a>
              <a className="text-link" href="#contact">
                Start a conversation
              </a>
            </div>
          </div>
          <figure className="hero-portrait">
            <Image
              src="/images/otshepeng-setuke-portrait.png"
              alt="Portrait of Otshepeng Setuke"
              width={500}
              height={500}
              priority
              sizes="(max-width: 760px) 80vw, 36vw"
            />
            <figcaption>
              <span>{profile.name}</span>
              <span>{profile.location}</span>
            </figcaption>
          </figure>
        </section>

        <section className="dark" aria-label="Selected achievements">
          <div className="shell evidence">
            {achievements.map((achievement) => (
              <article key={achievement.id}>
                <strong>{achievement.value}</strong>
                <h2>{achievement.label}</h2>
                <p>{achievement.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="shell section">
          <div className="section-heading">
            <p className="eyebrow">01 / Experience</p>
            <h2>Where product thinking meets engineering practice.</h2>
            <p className="lead">
              From learning the craft to shipping and supporting products,
              across the teams and systems behind them.
            </p>
          </div>
          <div className="timeline">
            {experience.map((entry, index) => (
              <article className="timeline-entry" key={entry.id}>
                <div className="timeline-marker" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="timeline-content">
                  <p className="eyebrow">
                    {entry.period} · {entry.organization}
                  </p>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                  <ul>
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="engineering" className="dark">
          <div className="shell section">
            <div className="section-heading">
              <p className="eyebrow">02 / Engineering</p>
              <h2>Engineering capabilities, grounded in practice.</h2>
            </div>
            <div className="practice-grid">
              <article><p className="eyebrow">01 / Build</p><h3>Full-stack product engineering</h3><p>Business workflows, multi-tenant SaaS, reactive interfaces and data integrations.</p><p className="practice-stack">PHP · Laravel · Livewire · Filament · React</p></article>
              <article><p className="eyebrow">02 / Connect</p><h3>Applied intelligence &amp; integration</h3><p>AI-assisted workflows, external APIs, real-time collaboration and human-controlled automation.</p><p className="practice-stack">AWS · Bedrock · OAuth 2.0 · n8n</p></article>
              <article><p className="eyebrow">03 / Deliver</p><h3>Quality &amp; reliable delivery</h3><p>Regression testing, release readiness, troubleshooting and stakeholder enablement.</p><p className="practice-stack">Dusk · PHPUnit · Pest · GitHub Actions</p></article>
            </div>
            <details className="technical-inventory">
              <summary>Explore complete technical capabilities</summary>
            <div className="capability-list">
              {competencies.map((capability, index) => (
                <article className="capability-row" key={capability.id}>
                  <span className="capability-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{capability.title}</h3>
                  <div className="capability-detail">
                    <ul className="skill-list">
                      {capability.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                    {capability.context ? (
                      <p className="capability-context">{capability.context}</p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
            </details>
          </div>
        </section>

        <section id="work" className="shell section">
          <div className="section-heading">
            <p className="eyebrow">03 / Selected work</p>
            <h2>Systems shaped around real work.</h2>
            <p className="lead">
              Selected product domains, independent work and engineering
              challenges from across my practice.
            </p>
          </div>
          <div className="featured-work">
            {featuredWork.map((entry, index) => (
              <article className="featured-case" key={entry.id}>
                <CaseStudyVisual type={entry.visual} index={index + 1} />
                <div className="featured-case-copy">
                  <p className="eyebrow">{entry.category}</p>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                  {entry.id === "public-sector" ? <Link className="case-study-link" href="/work/education-workflows">Explore the education workflow case study</Link> : null}
                  <ul>
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="note">
            Diagrams are conceptual summaries of CV-described work, not
            production architecture or client screenshots.
          </p>
          <div className="independent-work" aria-label="Independent projects">
            {independentWork.map((entry) => (
              <article className="independent-entry" key={entry.id}>
                <div>
                  <p className="eyebrow">{entry.category}</p>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </div>
                <ul>
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="credentials" className="dark">
          <div className="shell section">
            <div className="section-heading">
              <p className="eyebrow">04 / Credentials</p>
              <h2>Learning, practice and recognition.</h2>
            </div>
            {[
              { title: "Certification & education", items: credentials.filter(c => c.category === "Professional certification" || c.category === "Education") },
              { title: "Professional training & accreditation", items: credentials.filter(c => c.category.startsWith("AWS Partner")) },
              { title: "Developer achievements", items: credentials.filter(c => c.category === "GitHub achievement") },
            ].map(group => (
            <section className="credential-group" key={group.title} aria-label={group.title}>
              <h3 className="credential-group-title">{group.title}</h3>
              <div className="credential-gallery">
              {group.items.map((credential) => (
                <article
                  className={`credential credential--${credential.mark}`}
                  key={credential.id}
                >
                  {credential.mark === "codespace" ? (
                    <CodeSpaceLogo />
                  ) : credential.imageSrc && credential.imageAlt ? (
                    <div
                      className={`credential-image-frame${credential.mark === "aws" ? " credential-image-frame--aws" : ""}`}
                    >
                      <Image
                        alt={credential.imageAlt}
                        className="credential-image"
                        height={72}
                        src={credential.imageSrc}
                        width={72}
                      />
                    </div>
                  ) : (
                    <div className="credential-mark" aria-hidden="true">
                      {credentialMarks[credential.mark]}
                    </div>
                  )}
                  <div className="credential-copy">
                    <p className="eyebrow">{credential.category}</p>
                    <h3>{credential.title}</h3>
                    <p>
                      {credential.issuer}
                      {credential.year ? (
                        <>
                          {" "}
                          <span aria-hidden="true">·</span> {credential.year}
                        </>
                      ) : null}
                    </p>
                    {credential.detail ? (
                      <p>{credential.detail}</p>
                    ) : null}
                    {credential.accountLabel ? (
                      <p className="credential-account">{credential.accountLabel}</p>
                    ) : null}
                    {credential.href && credential.linkLabel ? (
                      <a
                        href={credential.href}
                        {...(credential.href.startsWith("http")
                          ? { rel: "noopener noreferrer", target: "_blank" }
                          : { download: true })}
                      >
                        {credential.linkLabel}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                    {credential.secondaryHref && credential.secondaryLabel ? (
                      <a
                        href={credential.secondaryHref}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {credential.secondaryLabel}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
              </div>
            </section>
            ))}
            <div className="developer-achievements">
              <div className="developer-achievements-heading">
                <p className="eyebrow">Google Developer Program</p>
                <h3>Technical learning, earned along the way.</h3>
              </div>
              <div className="developer-achievement-featured">
                {googleDeveloperAchievements
                  .filter((achievement) => achievement.featured)
                  .map((achievement) => (
                    <article key={achievement.id}>
                      <p className="eyebrow">{achievement.category}</p>
                      <h4>{achievement.title}</h4>
                      <p>{achievement.account}</p>
                      <time>{achievement.earnedOn}</time>
                      <div className="achievement-links">
                        {achievement.badgeInfoHref ? (
                          <a
                            href={achievement.badgeInfoHref}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            Badge information
                          </a>
                        ) : null}
                        <a
                          href={achievement.profileHref}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          Profile
                        </a>
                      </div>
                    </article>
                  ))}
              </div>
              <details className="developer-achievements-more">
                <summary>More developer achievements and community activity</summary>
                <ul>
                  {googleDeveloperAchievements
                    .filter((achievement) => !achievement.featured)
                    .map((achievement) => (
                      <li key={achievement.id}>
                        <span>
                          <strong>{achievement.title}</strong>
                          <small>{achievement.account}</small>
                          <span className="achievement-links">
                            {achievement.badgeInfoHref ? (
                              <a
                                href={achievement.badgeInfoHref}
                                rel="noopener noreferrer"
                                target="_blank"
                              >
                                Badge information
                              </a>
                            ) : null}
                            <a
                              href={achievement.profileHref}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              Profile
                            </a>
                          </span>
                        </span>
                        <time>{achievement.earnedOn}</time>
                      </li>
                    ))}
                </ul>
              </details>
              <p className="note">
                A growing record of hands-on learning and developer community
                participation.
              </p>
            </div>
            <p className="note">
              The AWS professional certification is distinct from AWS Partner
              training and accreditation. Digital credentials are available
              through Credly.
            </p>
          </div>
        </section>

        <section id="diaries" className="diaries-section">
          <div className="shell diaries-layout">
            <div className="diaries-title">
              <p className="eyebrow">05 / Software Diaries</p>
              <p className="diaries-name">Beyond<br />the Code.</p>
            </div>
            <div className="diaries-copy">
              <p className="eyebrow">Field notes on building software</p>
              <h2>Ideas from the work, not just the code.</h2>
              <p>
                Reflections on product engineering, applied AI, quality and
                the small decisions that make software more useful and
                dependable.
              </p>
              <Link className="diaries-link" href="/diaries">
                Explore Software Diaries <span aria-hidden="true">↗</span>
              </Link>
              <a
                className="diaries-social-link"
                href={profile.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                Follow on LinkedIn
              </a>
            </div>
            <Link className="diaries-issue" href="/diaries#hackathon-judge">
              <span>SOFTWARE DIARIES · SPECIAL EDITION</span>
              <strong>30</strong>
              <span>submissions reviewed</span>
              <span>Explore the edition <span aria-hidden="true">↗</span></span>
            </Link>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="shell contact-content">
            <div className="contact-heading">
              <p className="eyebrow">06 / Contact</p>
              <h2>Let’s start a conversation.</h2>
              <p>
                Have a role, collaboration or interesting problem in mind?
                Share a little about it and I’ll get back to you.
              </p>
            </div>
            <ContactForm />
            <div className="contact-links" aria-label="Other ways to connect">
              <a
                aria-label="View LinkedIn profile"
                className="contact-icon-link"
                href={profile.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                <LinkedInIcon />
              </a>
              <a
                className="contact-social-link"
                href={profile.linkedinMessaging}
                rel="noopener noreferrer"
                target="_blank"
              >
                Message me on LinkedIn
              </a>
              <a
                aria-label="Compose in Gmail"
                className="contact-icon-link"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=Portfolio%20inquiry`}
                rel="noopener noreferrer"
                target="_blank"
              >
                <GmailIcon />
              </a>
              <a
                aria-label="Use your email app"
                className="contact-icon-link"
                href={`mailto:${profile.email}?subject=Portfolio%20inquiry`}
              >
                <EmailIcon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="shell footer">
        <span>{profile.name}</span>
        <span>{profile.tagline}</span>
        <Link href={profile.resume}>View résumé</Link>
      </footer>
    </>
  );
}
