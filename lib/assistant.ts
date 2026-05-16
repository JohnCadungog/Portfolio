import type { SiteContent } from "@/types/site";

function includesAny(text: string, terms: string[]) {
  return terms.some((term) => text.includes(term));
}

export function getAssistantResponse(question: string, content: SiteContent) {
  const normalized = question.toLowerCase().trim();
  const engineerIdentity = content.hero.identities.find(
    (identity) => identity.id === "engineer",
  );
  const designerIdentity = content.hero.identities.find(
    (identity) => identity.id === "designer",
  );
  const engineeringProjects = content.projects.items.filter((project) =>
    project.filters.includes("Engineering"),
  );
  const featuredProjects = engineeringProjects.slice(0, 3);

  const matchingProject = content.projects.items.find((project) => {
    const title = project.title.toLowerCase();
    return normalized.includes(title) || title.split(" ").some((part) => normalized.includes(part));
  });

  if (matchingProject) {
    return `${matchingProject.title}: ${matchingProject.role}. Stack: ${matchingProject.stack.join(", ")}.`;
  }

  if (
    includesAny(normalized, [
      "full stack",
      "full-stack",
      "software engineer",
      "software engineering",
      "backend",
      "frontend",
      "tech stack",
      "stack",
      "spring",
      "react",
      "java",
      "api",
    ]) &&
    engineerIdentity
  ) {
    return `${engineerIdentity.title}. Stack: ${engineerIdentity.techStack.join(", ")}.`;
  }

  if (
    includesAny(normalized, [
      "ui",
      "ux",
      "design",
      "designer",
      "website",
      "figma",
      "behance",
      "branding",
      "visual",
    ]) &&
    designerIdentity
  ) {
    return `${designerIdentity.title}. Tools: ${designerIdentity.techStack.join(", ")}. Behance: ${content.profile.behanceHref}`;
  }

  if (
    includesAny(normalized, [
      "automation",
      "n8n",
      "workflow",
      "webhook",
      "integration",
    ])
  ) {
    return `${content.automation.title}: ${content.automation.summary} Tools: ${content.automation.tools.join(", ")}.`;
  }

  if (
    includesAny(normalized, [
      "project",
      "projects",
      "portfolio",
      "work",
      "best work",
      "strongest",
    ])
  ) {
    return `Featured software projects: ${featuredProjects
      .map((project) => project.title)
      .join(", ")}.`;
  }

  if (
    includesAny(normalized, [
      "experience",
      "accenture",
      "freelance",
      "career",
      "resume",
      "worked",
    ])
  ) {
    return "John worked as an Associate Software Engineer at Accenture and as a Freelance UI/UX Designer/Graphic Designer since October 2019.";
  }

  if (
    includesAny(normalized, [
      "education",
      "school",
      "university",
      "degree",
      "computer science",
    ])
  ) {
    return "BS Computer Science, Cebu Institute of Technology - University (2020 - 2025), First Year Parangal Awardee.";
  }

  if (
    includesAny(normalized, [
      "contact",
      "email",
      "phone",
      "linkedin",
      "location",
      "hire",
      "reach",
    ])
  ) {
    return `Email: ${content.profile.email}. Phone: ${content.profile.phone}. LinkedIn: ${content.profile.linkedInHref}. Behance: ${content.profile.behanceHref}.`;
  }

  return "Ask about stack, UI/UX, projects, experience, automation (n8n), education, or contact.";
}
