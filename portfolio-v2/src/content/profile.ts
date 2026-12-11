export interface PortfolioProfile {
  name: string;
  role: string;
  tagline: string;
  location: string;
  summary: string;
  email: string;
  github: string;
  linkedin: string;
  linkedinMessaging: string;
  portfolio: string;
  credly: string;
  resume: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  organization: string;
  title: string;
  description: string;
  highlights: readonly string[];
}

export interface Capability {
  id: string;
  title: string;
  technologies: readonly string[];
  context?: string;
}

export interface WorkEntry {
  id: string;
  category: string;
  title: string;
  description: string;
  highlights: readonly string[];
  visual: "workflow" | "collaboration" | "release" | "product";
  featured?: boolean;
}

export interface CredentialEntry {
  id: string;
  title: string;
  category: string;
  issuer: string;
  year?: string;
  detail?: string;
  mark: "aws" | "github" | "codespace";
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
  linkLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  accountLabel?: string;
}

export interface GoogleDeveloperAchievement {
  id: string;
  title: string;
  earnedOn: string;
  account: "Personal Google Developer profile" | "Work-linked Google Developer profile";
  category: "Technical learning" | "Developer community";
  profileHref: string;
  badgeInfoHref?: string;
  featured?: boolean;
}

export interface LinkedInArticle {
  id: string;
  title: string;
  href: string;
}

export interface LinkedInPost {
  id: string;
  title: string;
  publisher: string;
  href: string;
  embedUrl: string;
}

export interface AchievementEntry {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export const profile: PortfolioProfile = {
  name: "Otshepeng Setuke",
  role: "Product Engineer",
  tagline: "Code. Create. Captivate.",
  location: "Cape Town, South Africa",
  summary:
    "AWS-certified engineering professional with experience across multi-tenant SaaS, public-sector ERP, real-time customer support, applied AI and enterprise technical operations.",
  email: "or.setuke@gmail.com",
  github: "https://github.com/shaniquah",
  linkedin: "https://www.linkedin.com/in/otshepeng-setuke",
  linkedinMessaging:
    "https://www.linkedin.com/messaging/thread/new/?recipientUrns=List%28ACoAACZOiywBt3EWwsUr1Ixk48WOr5FWPojGdj0%29",
  portfolio: "https://or-setuke.vercel.app",
  credly: "https://www.credly.com/users/otshepeng-setuke/badges",
  resume: "/resume",
};

export const experience: readonly TimelineEntry[] = [
  {
    id: "hashdata-current",
    period: "Dec 2025 – Present",
    organization: "HashData (Pty) Ltd",
    title: "Product engineering and technical operations",
    description:
      "Cross-functional engineering across enterprise software, SaaS and public-sector products.",
    highlights: [
      "Translate business requirements into implementation plans, technical designs and testable features.",
      "Support code reviews, release readiness and post-deployment validation.",
      "Lead or coordinate selected QA initiatives, stakeholder demos, documentation and customer onboarding.",
    ],
  },
  {
    id: "hashdata-intern",
    period: "Dec 2024 – Nov 2025",
    organization: "HashData (Pty) Ltd",
    title: "Software Developer Intern",
    description:
      "Full-stack delivery spanning engineering, technical product ownership, QA and production support.",
    highlights: [
      "Developed Laravel, PHP, Livewire and Filament features with MySQL.",
      "Implemented validation, access control, document management and responsive user workflows.",
      "Diagnosed application and infrastructure issues and applied AI-assisted workflows with human review.",
    ],
  },
  {
    id: "codespace",
    period: "Jan – Dec 2023",
    organization: "CodeSpace Academy",
    title: "Student Software Engineer",
    description:
      "Completed an immersive software engineering learnership focused on practical application development.",
    highlights: [
      "Built JavaScript, React and Next.js applications in collaborative teams.",
      "Collaborated through Git, pull requests, peer review and Agile delivery workflows.",
      "Developed portfolio projects and a React Native learning application; presented demos and authored onboarding documentation.",
    ],
  },
] as const;

export const achievements: readonly AchievementEntry[] = [
  {
    id: "production-products",
    value: "7",
    label: "Production products",
    detail:
      "Contributed to products across accounting, HR, support, education, recruitment and public-sector systems.",
  },
  {
    id: "pull-requests",
    value: "910",
    label: "Pull requests authored",
    detail:
      "859 of 890 analysed PRs merged (96.5%), per the December 2026 activity audit.",
  },
  {
    id: "school-workflows",
    value: "159",
    label: "Schools supported",
    detail:
      "Through document-generation workflows with digital signatures and summary reporting.",
  },
  {
    id: "browser-tests",
    value: "30+",
    label: "Browser test cases",
    detail:
      "Designed and executed with a 100% pass rate after debugging the test scenarios.",
  },
] as const;

export const competencies: readonly Capability[] = [
  {
    id: "backend",
    title: "Backend & data",
    technologies: [
      "PHP",
      "Laravel",
      "Eloquent",
      "Laravel Auth",
      "Laravel Sanctum",
      "Laravel Facades",
      "Laravel Fortify",
      "OAuth 2.0",
      "OpenID Connect",
      "Authentication middleware",
      "REST APIs",
      "External API integration",
      "Node.js",
      "Queues & scheduled jobs",
      "RBAC & multi-tenancy",
      "MySQL",
      "PostgreSQL",
      "Redis",
      "Meilisearch",
      "ClickHouse",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    technologies: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Redux",
      "Livewire",
      "FilamentPHP",
      "FluxUI",
      "Alpine.js",
      "Tailwind CSS",
      "Bootstrap",
      "HTML & CSS",
      "Vite",
    ],
  },
  {
    id: "cloud-ai",
    title: "Cloud & AI",
    technologies: [
      "AWS S3",
      "AWS CodeBuild",
      "IAM",
      "Lambda",
      "EC2",
      "Elastic Beanstalk",
      "Amazon Bedrock",
      "Bedrock Knowledge Bases",
      "AI orchestration",
      "Structured tool interactions",
    ],
    context: "Human review and consent-gated actions.",
  },
  {
    id: "delivery",
    title: "Delivery & integration",
    technologies: [
      "Git & GitHub",
      "Bitbucket",
      "GitHub Actions",
      "Vercel",
      "n8n",
      "WebSockets",
      "Laravel Reverb & Echo",
      "PWA",
      "Cross-platform web-view integrations",
      "Firebase Cloud Messaging",
      "Firebase App Distribution",
      "Flutter / FlutterFire",
      "Apple TestFlight & APNs",
      "Release signing",
    ],
  },
  {
    id: "quality",
    title: "Quality & product",
    technologies: [
      "Laravel Dusk",
      "Pest",
      "PHPUnit",
      "Regression & parity testing",
      "Root-cause analysis",
      "Security review",
      "Agile / Scrum",
      "Jira & ClickUp",
      "Technical documentation",
      "Client onboarding",
      "Reporting & analysis",
    ],
  },
  {
    id: "implementation",
    title: "Implementation & tooling",
    technologies: [
      "Composer",
      "npm",
      "Claude Code & Skills",
      "Chrome DevTools",
      "Amazon RDS troubleshooting",
      "Amazon SES integration",
      "Laravel Forge troubleshooting",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & prototyping",
    technologies: [
      "Inertia.js / React modernization",
      "Expo / React Native mobile foundations",
      "Flutter / Dart mobile foundations",
    ],
    context:
      "Architecture evaluation and cross-platform development exploration.",
  },
  {
    id: "infrastructure",
    title: "Infrastructure familiarity",
    technologies: [
      "Amazon Route 53",
      "Amazon CloudWatch",
      "Supabase",
      "MongoDB",
      "Claude Cowork",
    ],
    context:
      "Infrastructure documentation and foundational familiarity; not represented as production expertise.",
  },
] as const;

export const work: readonly WorkEntry[] = [
  {
    id: "public-sector",
    category: "Public-sector systems",
    title: "ERP and education workflows",
    description:
      "Modernized and validated government ERP workflows across analytics, reporting, workforce, attendance, procurement and document management.",
    highlights: [
      "School-fee exemption calculations and authorized digital signing.",
      "Migration, permission, data-integrity and document-rendering validation.",
      "Dashboards, reusable components, search and analytics integration.",
    ],
    visual: "workflow",
    featured: true,
  },
  {
    id: "saas",
    category: "Enterprise SaaS",
    title: "Accounting, HR, payroll and CRM",
    description:
      "Delivered product workflows for invoicing, VAT, quotations, transfers, budgets, subscriptions, payroll and tenant operations.",
    highlights: [
      "Payment approvals and plan-aware tenant features.",
      "AI-assisted onboarding with explicit confirmation controls.",
      "Role-based permissions and tenant isolation.",
    ],
    visual: "product",
    featured: true,
  },
  {
    id: "support",
    category: "Real-time collaboration",
    title: "Customer support platform",
    description:
      "Contributed to technical product delivery for a multi-tenant support platform with chat, ticketing and AI-to-human escalation.",
    highlights: [
      "Embeddable widgets and real-time collaboration.",
      "Co-browsing and consent-based screen sharing.",
      "Bedrock knowledge bases and cross-platform integrations.",
    ],
    visual: "collaboration",
    featured: true,
  },
  {
    id: "linklens",
    category: "Independent engineering",
    title: "LinkLens AI",
    description:
      "Laravel analytics and AI-assisted content application with Laravel Fortify authentication and a custom LinkedIn OAuth flow.",
    highlights: [
      "Implemented a custom LinkedIn OAuth 2.0 authorization-code flow with Laravel's native HTTP client.",
      "GitHub Actions CI/CD.",
      "AWS CodeBuild and Elastic Beanstalk.",
      "Independent project · Oct 2025 – Aug 2026.",
    ],
    visual: "product",
  },
  {
    id: "sovereign-os",
    category: "Independent prototype · Test stage",
    title: "Sovereign OS",
    description:
      "Personal application prototype focused on build and release workflows.",
    highlights: [
      "Developed web CI and Android build workflows.",
      "Worked on release-signing continuity and backup/recovery engineering.",
      "Prototype work · Dec 2026.",
    ],
    visual: "release",
  },
] as const;

export const credentials: readonly CredentialEntry[] = [
  {
    id: "aws",
    title: "AWS Certified Cloud Practitioner",
    category: "Professional certification",
    issuer: "Amazon Web Services",
    year: "2025",
    mark: "aws",
    imageSrc: "/images/credentials/aws-cloud-practitioner.png",
    imageAlt: "AWS Certified Cloud Practitioner badge",
    href: "/certifications/aws-certified-cloud-practitioner.pdf",
    linkLabel: "View AWS certificate PDF",
    secondaryHref: "https://www.credly.com/users/otshepeng-setuke/badges",
    secondaryLabel: "View verified badges on Credly",
  },
  {
    id: "aws-cloud-economics",
    title: "AWS Partner: Cloud Economics Essentials",
    category: "AWS Partner training",
    issuer: "Amazon Web Services",
    mark: "aws",
    href: "https://www.credly.com/users/otshepeng-setuke/badges",
    linkLabel: "View Credly badge profile",
  },
  {
    id: "aws-sales-accredited",
    title: "AWS Partner: Sales Accredited",
    category: "AWS Partner accreditation",
    issuer: "Amazon Web Services",
    mark: "aws",
    href: "https://www.credly.com/users/otshepeng-setuke/badges",
    linkLabel: "View Credly badge profile",
  },
  {
    id: "aws-technical-accredited",
    title: "AWS Partner: Technical Accredited",
    category: "AWS Partner accreditation",
    issuer: "Amazon Web Services",
    mark: "aws",
    href: "https://www.credly.com/users/otshepeng-setuke/badges",
    linkLabel: "View Credly badge profile",
  },
  {
    id: "codespace-certificate",
    title: "Certificate in Software Engineering",
    category: "Education",
    issuer: "CodeSpace Academy",
    year: "Awarded January 2024",
    detail: "Course completed December 2023.",
    mark: "codespace",
    href: "/certifications/codespace-certificate-in-software-engineering.pdf",
    linkLabel: "View CodeSpace certificate PDF",
  },
  {
    id: "pull-shark",
    title: "Silver Pull Shark",
    category: "GitHub achievement",
    issuer: "GitHub",
    year: "Achieved",
    mark: "github",
    imageSrc: "/images/credentials/github-pull-shark-silver.png",
    imageAlt: "GitHub Silver Pull Shark achievement badge",
    href: "https://github.com/users/shaniquah/achievements/pull-shark",
    linkLabel: "View GitHub achievement",
  },
  {
    id: "pair-extraordinaire",
    title: "Gold Pair Extraordinaire",
    category: "GitHub achievement",
    issuer: "GitHub",
    year: "Achieved",
    mark: "github",
    imageSrc: "/images/credentials/github-pair-extraordinaire-gold.png",
    imageAlt: "GitHub Gold Pair Extraordinaire achievement badge",
    href: "https://github.com/users/shaniquah/achievements/pair-extraordinaire",
    linkLabel: "View GitHub achievement",
  },
] as const;

export const googleDeveloperAchievements: readonly GoogleDeveloperAchievement[] = [
  {
    id: "code-whisperer",
    title: "Code Whisperer",
    earnedOn: "16 Nov 2025",
    account: "Work-linked Google Developer profile",
    category: "Technical learning",
    profileHref: "https://g.dev/otshepengsetukework",
    badgeInfoHref:
      "https://me.developers.google.com/badges/activity/chrome-devtools/code-whisperer",
    featured: true,
  },
  {
    id: "chrome-devtools-user",
    title: "Chrome DevTools User",
    earnedOn: "15 Nov 2025",
    account: "Work-linked Google Developer profile",
    category: "Technical learning",
    profileHref: "https://g.dev/otshepengsetukework",
    badgeInfoHref:
      "https://me.developers.google.com/badges/activity/chrome-devtools/chrome-devtools-user?u=115347962584319913694",
    featured: true,
  },
  {
    id: "kotlin-learning",
    title: "Introduction to programming in Kotlin",
    earnedOn: "7 Dec 2026",
    account: "Personal Google Developer profile",
    category: "Technical learning",
    profileHref: "https://g.dev/otshepengsetuke",
    badgeInfoHref:
      "https://me.developers.google.com/badges/playlists/android/android-basics-compose-unit-1-pathway-1",
    featured: true,
  },
  {
    id: "learning",
    title: "Learning",
    earnedOn: "7 Dec 2026",
    account: "Personal Google Developer profile",
    category: "Developer community",
    profileHref: "https://g.dev/otshepengsetuke",
    badgeInfoHref: "https://me.developers.google.com/badges/recognitions/learnings",
  },
  {
    id: "first-learning-pathway",
    title: "First Learning Pathway and Quiz badge",
    earnedOn: "7 Dec 2026",
    account: "Personal Google Developer profile",
    category: "Developer community",
    profileHref: "https://g.dev/otshepengsetuke",
    badgeInfoHref: "https://me.developers.google.com/badges/playlists/first-playlist",
  },
  {
    id: "android-studio-rabbit",
    title: "Android Studio – Rabbit releases",
    earnedOn: "6 Dec 2026",
    account: "Personal Google Developer profile",
    category: "Developer community",
    profileHref: "https://g.dev/otshepengsetuke",
    badgeInfoHref:
      "https://me.developers.google.com/badges/activity/android/install-android-studio-rabbit",
  },
  {
    id: "maps-innovators",
    title: "Google Maps Platform Innovators",
    earnedOn: "6 Dec 2026",
    account: "Personal Google Developer profile",
    category: "Developer community",
    profileHref: "https://g.dev/otshepengsetuke",
    badgeInfoHref: "https://me.developers.google.com/badges/community/innovators/maps",
  },
  {
    id: "cloud-nvidia",
    title: "Google Cloud & NVIDIA community member",
    earnedOn: "6 Dec 2026",
    account: "Personal Google Developer profile",
    category: "Developer community",
    profileHref: "https://g.dev/otshepengsetuke",
    badgeInfoHref: "https://me.developers.google.com/badges/nvidia-developer",
  },
  {
    id: "gemini-agent-ready",
    title: "Gemini Agent Ready",
    earnedOn: "6 Dec 2026",
    account: "Personal Google Developer profile",
    category: "Developer community",
    profileHref: "https://g.dev/otshepengsetuke",
  },
  {
    id: "joined-program",
    title: "Joined the Google Developer Program",
    earnedOn: "6 Dec 2026",
    account: "Personal Google Developer profile",
    category: "Developer community",
    profileHref: "https://g.dev/otshepengsetuke",
    badgeInfoHref: "https://me.developers.google.com/badges/profile/created-profile",
  },
] as const;

export const linkedinArticles: readonly LinkedInArticle[] = [
  {
    id: "beyond-the-code",
    title:
      "Beyond the Code: What Building Real Products Has Taught Me About Engineering in the Age of AI",
    href: "https://www.linkedin.com/pulse/beyond-code-what-building-real-products-has-taught-me-setuke-otbtf/",
  },
  {
    id: "hackathon-judge",
    title: "On the Other Side of the Table: Lessons from My First Hackathon as a Judge",
    href: "https://www.linkedin.com/pulse/other-side-table-lessons-from-my-first-hackathon-judge-setuke-buapf/",
  },
] as const;

export const linkedinPosts: readonly LinkedInPost[] = [
  {
    id: "software-diaries-volume-one",
    title: "Software Diaries | Vol. 01: Beyond the Code",
    publisher: "Otshepeng Setuke",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7535411148452524032/",
    embedUrl:
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7535411148452524032",
  },
  {
    id: "qa-automation",
    title: "Breaking into QA Automation",
    publisher: "Otshepeng Setuke",
    href: "https://www.linkedin.com/feed/update/urn:li:share:7353854057444270080/",
    embedUrl:
      "https://www.linkedin.com/embed/feed/update/urn:li:share:7353854057444270080",
  },
  {
    id: "hackathon-special-edition",
    title: "Software Diaries | Special Edition: On the Other Side of the Table",
    publisher: "Otshepeng Setuke",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7536080615763419136/",
    embedUrl:
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7536080615763419136",
  },
  {
    id: "credify3-system-thinking",
    title: "Meet the minds behind the Credify3 System Thinking Challenge",
    publisher: "Credify",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7521969399185125377/",
    embedUrl:
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7521969399185125377",
  },
] as const;
