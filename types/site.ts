export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export type HeroMetric = {
  value: string;
  label: string;
  detail: string;
};

export type HeroIdentity = {
  id: "engineer" | "designer";
  label: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  techLabel: string;
  techStack: string[];
  strengths: string[];
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
};

export type AboutStat = {
  value: string;
  label: string;
  description: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  logoSrc?: string;
  companyHref?: string;
};

export type EducationItem = {
  institution: string;
  degree: string;
  period: string;
  achievement: string;
};

export type ProjectCategory = "All" | "Engineering" | "UIUX" | "Creative" | "AI";

export type Project = {
  title: string;
  description: string;
  role: string;
  stack: string[];
  filters: Exclude<ProjectCategory, "All">[];
  categoryLabel: string;
  highlights: string[];
  ctaLabel: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
  visualLabel: string;
  accentClassName: string;
};

export type DesignShowcaseItem = {
  title: string;
  description: string;
  label: string;
  chips: string[];
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
  accentClassName: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
};

export type ValuePoint = {
  title: string;
  description: string;
};

export type SummaryPillar = {
  title: string;
  description: string;
};

export type ContactLink = {
  label: string;
  value: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type AssistantPrompt = {
  label: string;
  question: string;
};

export type AutomationProfile = {
  title: string;
  summary: string;
  capabilities: string[];
  tools: string[];
};

export type SiteContent = {
  profile: {
    name: string;
    title: string;
    tagline: string;
    intro: string;
    heroImageSrc: string;
    location: string;
    email: string;
    phone: string;
    resumeHref: string;
    linkedInHref: string;
    behanceHref: string;
  };
  navigation: NavItem[];
  hero: {
    eyebrow: string;
    headline: string[];
    supportLine: string;
    description: string;
    metrics: HeroMetric[];
    identities: HeroIdentity[];
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    paragraphs: string[];
    stats: AboutStat[];
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    summary: string;
    items: ExperienceItem[];
    spotlightSkills: string[];
    education: EducationItem;
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    filters: ProjectCategory[];
    items: Project[];
  };
  designShowcase: {
    eyebrow: string;
    title: string;
    description: string;
    items: DesignShowcaseItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    groups: SkillGroup[];
  };
  values: {
    eyebrow: string;
    title: string;
    description: string;
    items: ValuePoint[];
  };
  summary: {
    eyebrow: string;
    title: string;
    quote: string;
    description: string;
    pillars: SummaryPillar[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    availability: string;
    links: ContactLink[];
    socials: SocialLink[];
  };
  assistant: {
    eyebrow: string;
    title: string;
    description: string;
    prompts: AssistantPrompt[];
  };
  automation: AutomationProfile;
};
