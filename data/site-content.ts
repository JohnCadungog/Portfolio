import type { SiteContent } from "@/types/site";

export const siteContent = {
  profile: {
    name: "John Cadungog",
    title: "Software Engineer & UI/UX Designer",
    tagline:
      "Designing elegant interfaces and engineering dependable digital products with equal care.",
    intro:
      "I design and build modern digital experiences, combining clean UI, thoughtful UX, and solid engineering execution.",
    heroImageSrc: "/images/profile/john-cadungog-cover.png",
    location: "Basak, Mandaue City, Cebu, Philippines",
    email: "johnlocay2@gmail.com",
    phone: "+63 946-247-9239",
    resumeHref: "/documents/john-cadungog-cv.pdf",
    linkedInHref: "https://www.linkedin.com/in/john-cadungog-480a5430a/",
    behanceHref: "https://www.behance.net/johncadungog1",
  },
  navigation: [
    { id: "home", label: "Home", href: "/" },
    { id: "experience", label: "Experience", href: "/#experience" },
    { id: "school", label: "School", href: "/#school" },
    { id: "projects", label: "Projects", href: "/#recent-projects" },
    { id: "certifications", label: "Certifications", href: "/#certifications" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ],
  hero: {
    eyebrow: "",
    headline: ["Software engineer", "and website UI/UX designer."],
    supportLine: "A clearer portfolio built for clients, recruiters, and hiring teams.",
    description:
      "This portfolio separates John's technical and design identities so visitors can understand the right story faster.",
    metrics: [
      {
        value: "Backend + Frontend",
        label: "Full-stack execution",
        detail: "APIs, web apps, and scalable implementation thinking.",
      },
      {
        value: "UI/UX + Branding",
        label: "Design-aware craft",
        detail: "Clean hierarchy, visual polish, and user-focused interaction work.",
      },
      {
        value: "AI-assisted",
        label: "Modern workflow",
        detail: "Using AI tools to move faster while keeping quality and intent human.",
      },
    ],
    identities: [
      {
        id: "engineer",
        label: "Software Engineer",
        title: "Software Engineer",
        eyebrow: "Full-stack systems, APIs, and practical delivery.",
        summary:
          "I build reliable software products across backend services, APIs, databases, and frontend interfaces.",
        description:
          "My software engineering work is full-stack. I am strongest in Java and Spring-based backend development, but I also work on frontend interfaces with React, Vue, HTML, CSS, and JavaScript. I focus on clean implementation, scalable structure, and practical product delivery.",
        techLabel: "Full-stack tech stack",
        techStack: [
          "Java",
          "Spring Boot",
          "REST APIs",
          "SQL",
          "MySQL",
          "React",
          "Vue.js",
          "JavaScript",
          "HTML",
          "CSS",
          "Python",
          "C#",
          "Git",
          "n8n",
        ],
        strengths: [
          "Backend development in structured engineering environments",
          "API implementation and full-stack product work",
          "Clean, maintainable frontend and backend collaboration",
        ],
        primaryCtaLabel: "Explore Software Work",
        primaryCtaHref: "/johncadungog/softwareengineer",
        secondaryCtaLabel: "Contact John",
        secondaryCtaHref: "/#contact",
      },
      {
        id: "designer",
        label: "Website UI/UX Designer",
        title: "Website UI/UX Designer",
        eyebrow: "Website UI/UX, branding, and visual communication.",
        summary:
          "I design websites and digital interfaces that feel polished, easy to use, and ready to build.",
        description:
          "My design work focuses on website UI/UX, interface hierarchy, branding, and visual communication. I use design thinking to make websites clearer, more attractive, and easier for users to understand while keeping the final output practical for development.",
        techLabel: "Design toolkit",
        techStack: [
          "Figma",
          "Canva",
          "Adobe Photoshop",
          "Illustrator",
          "UI Design",
          "UX Thinking",
          "Branding",
          "Visual Design",
        ],
        strengths: [
          "Website UI design with clear layout and hierarchy",
          "Brand-aware visuals for product and marketing use",
          "Design decisions that support frontend implementation",
        ],
        primaryCtaLabel: "Explore UI/UX Work",
        primaryCtaHref: "/johncadungog/uiux",
        secondaryCtaLabel: "Contact John",
        secondaryCtaHref: "/#contact",
      },
    ],
  },
  about: {
    eyebrow: "About John",
    title: "A cross-disciplinary builder with both engineering rigor and visual intuition.",
    description:
      "John works at the intersection of product design and software development, translating ideas into digital experiences that are technically sound and visually considered.",
    paragraphs: [
      "He is a Software Engineer with hands-on experience in backend systems, APIs, web applications, and full-stack product work. Across enterprise environments and independent client projects, he has learned how to balance structured delivery with practical problem-solving.",
      "Alongside engineering, John has developed a strong background in UI/UX and graphic design. That combination allows him to think beyond implementation details and shape products with stronger usability, clearer communication, and a more polished visual finish.",
      "He embraces AI-assisted workflows to improve speed and exploration while keeping a human touch at the center of decision-making. The goal is always the same: create meaningful digital products that feel intentional, useful, and well-crafted.",
    ],
    stats: [
      {
        value: "Enterprise-ready",
        label: "Engineering foundation",
        description: "Comfortable with structured teams, Agile delivery, and maintainable systems.",
      },
      {
        value: "Design-aware",
        label: "Visual decision making",
        description: "Brings UI hierarchy, branding sense, and UX thinking into development work.",
      },
      {
        value: "AI-augmented",
        label: "Thoughtful efficiency",
        description: "Uses modern tooling to accelerate output without sacrificing craft or clarity.",
      },
    ],
  },
  experience: {
    eyebrow: "Resume Highlights",
    title: "Software development experience shaped by both product discipline and design execution.",
    description:
      "From backend systems and APIs to freelance design work, John has built a profile that bridges technical delivery with a sharp eye for user experience.",
    summary:
      "Associate Software Engineer specializing in Java and Spring Boot, with hands-on experience designing and developing RESTful APIs, scalable backend systems, and delivering enterprise applications in Agile environments using Azure DevOps. Experienced in implementing business logic, integrating React-based frontends, and delivering end-to-end features in sprint cycles. Strong understanding of clean architecture, version control workflows, and enterprise development standards, with a focus on writing maintainable, high-performance code.",
    items: [
      {
        company: "Accenture",
        role: "Associate Software Engineer | Spring & Java Developer",
        period: "May 2025 - Present",
        summary:
          "Completed enterprise training in Java, Spring Boot, React, and JavaScript while building backend services and APIs for internal applications in an Agile Scrum environment.",
        highlights: [
          "Designed and developed RESTful APIs using Spring Boot for enterprise internal applications.",
          "Implemented business logic, validation, and exception handling for reliable backend services.",
          "Collaborated with frontend developers to integrate APIs with React-based interfaces.",
          "Worked in Agile Scrum using Azure DevOps for user stories, sprint tasks, and bug tracking.",
          "Participated in code reviews and technical discussions to maintain coding standards.",
          "Authored and maintained API documentation for cross-team integration and scalability.",
        ],
        stack: ["Java", "Spring Boot", "REST APIs", "React", "Azure DevOps", "Agile Scrum"],
        logoSrc: "/images/brands/accenture-logo.webp",
        companyHref: "https://www.accenture.com/",
      },
      {
        company: "Pixel8 Web Consultancy Inc",
        role: "Full Stack Developer Intern",
        period: "July 2024 - August 2024",
        summary:
          "Developed and maintained backend architecture for the CQFS project with reliable server-side performance and secure API integration.",
        highlights: [
          "Developed and maintained backend architecture of CQFS with seamless frontend integration.",
          "Collaborated with cross-functional teams to improve UX through backend/frontend coordination.",
          "Reviewed and audited peer code for best practices and company standards.",
          "Promoted to QA role to test code, identify bugs, and improve performance and reliability.",
          "Contributed to secure API development and security hardening measures.",
          "Utilized Git workflows for clean team integration and version control.",
        ],
        stack: ["Java", "Backend Architecture", "REST APIs", "QA", "Git", "Security"],
      },
      {
        company: "Freelance Graphic Designer",
        role: "UI/UX Designer & Visual Creative",
        period: "October 2019 - Present",
        summary:
          "Delivered branding, digital design, interface concepts, and frontend support for visual-first client work across web and marketing touchpoints.",
        highlights: [
          "Designed interfaces, identity assets, and communication visuals for digital products and campaigns.",
          "Supported frontend execution where design intent needed clean implementation.",
          "Balanced brand expression, usability, and practical delivery across varied freelance engagements.",
        ],
        stack: ["Figma", "Canva", "Adobe Tools", "Branding", "UI Design"],
      },
    ],
    spotlightSkills: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "SQL / MySQL",
      "React",
      "Vue.js",
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "C#",
      "Git",
      "Figma",
      "Canva",
      "Adobe tools",
      "UI/UX Design",
      "AI-assisted workflows",
    ],
    education: {
      institution: "Cebu Institute of Technology - University",
      degree: "Bachelor of Science in Computer Science",
      period: "2020 - 2025",
      achievement: "First Year Parangal Awardee",
    },
  },
  projects: {
    eyebrow: "Featured Projects",
    title: "Selected work across engineering, interface design, and AI-assisted product development.",
    description:
      "A curated mix of app development, machine learning, language tooling, and interface-focused work that reflects both technical breadth and product sensitivity.",
    filters: ["All", "Engineering", "UIUX", "Creative", "AI"],
    items: [
      {
        title: "EcoSwap Android Application",
        description:
          "A mobile marketplace experience focused on browsing and shop functionality, supported by live Firebase data synchronization.",
        role: "Frontend & Backend Developer",
        stack: ["Java", "Android", "Firebase"],
        filters: ["Engineering", "UIUX"],
        categoryLabel: "Engineering",
        highlights: [
          "Built homepage and shop page experiences.",
          "Managed Firebase database requests and real-time sync behavior.",
          "Shaped both interface delivery and supporting application logic.",
        ],
        ctaLabel: "Explore Project",
        href: "/#contact",
        imageSrc: "/images/projects/ecoswap.png",
        imageAlt: "EcoSwap application visual identity",
        visualLabel: "Android marketplace flow",
        accentClassName: "from-sky-500/30 via-cyan-400/20 to-slate-950",
      },
      {
        title: "ElevateMe",
        description:
          "A web experience that paired frontend implementation with prompt-engineering support for AI-powered interactions.",
        role: "Frontend Developer / AI Prompt Engineer",
        stack: ["React", "Prompt Engineering", "AI API"],
        filters: ["UIUX", "AI"],
        categoryLabel: "Design + AI",
        highlights: [
          "Designed and built the front end of the webpage.",
          "Worked on prompt engineering for AI model API usage.",
          "Connected interface clarity with emerging AI workflow design.",
        ],
        ctaLabel: "View Snapshot",
        href: "/#contact",
        imageSrc: "/images/projects/elevateme.png",
        imageAlt: "ElevateMe interface screenshot",
        visualLabel: "Product landing interface",
        accentClassName: "from-violet-500/30 via-indigo-400/20 to-slate-950",
      },
      {
        title: "Bird Bone to Bird Classification",
        description:
          "A machine learning project for bird classification using bone measurement datasets and model tuning for strong predictive performance.",
        role: "Machine Learning Developer",
        stack: ["Python", "Keras", "Scikit-learn", "CNN"],
        filters: ["AI", "Engineering"],
        categoryLabel: "AI / ML",
        highlights: [
          "Cleaned datasets and prepared features for training.",
          "Trained and tuned a classification model with hyperparameter iteration.",
          "Reached 98% performance across the evaluation workflow.",
        ],
        ctaLabel: "See Details",
        href: "/#contact",
        visualLabel: "ML performance dashboard",
        accentClassName: "from-teal-400/30 via-emerald-400/18 to-slate-950",
      },
      {
        title: "RSCPU Simulator",
        description:
          "A machine language simulator designed to help students better understand execution flow and low-level computing concepts.",
        role: "Developer",
        stack: ["Systems", "Simulation", "Education"],
        filters: ["Engineering"],
        categoryLabel: "Engineering",
        highlights: [
          "Built an educational simulator for machine language concepts.",
          "Focused on student comprehension through clear interaction flow.",
          "Translated technical logic into a usable learning tool.",
        ],
        ctaLabel: "Open Snapshot",
        href: "/#contact",
        visualLabel: "Instruction simulator",
        accentClassName: "from-blue-400/30 via-slate-400/14 to-slate-950",
      },
      {
        title: "Code Language Interpreter",
        description:
          "A custom Java interpreter project covering lexical analysis, parsing, and semantic handling across a miniature programming language.",
        role: "Java Developer",
        stack: ["Java", "Lexer", "Parser", "Semantics"],
        filters: ["Engineering"],
        categoryLabel: "Engineering",
        highlights: [
          "Implemented lexer and token generation.",
          "Built grammar parsing and semantic validation layers.",
          "Delivered an end-to-end interpretation pipeline in Java.",
        ],
        ctaLabel: "Inspect Build",
        href: "/#contact",
        imageSrc: "/images/projects/code-interpreter.png",
        imageAlt: "Code language interpreter project screenshot",
        visualLabel: "Compiler workflow",
        accentClassName: "from-fuchsia-500/28 via-sky-500/16 to-slate-950",
      },
      {
        title: "2D Plane Game",
        description:
          "A polished school project built in C# that showcased game logic, visual timing, and interactive development fundamentals.",
        role: "Developer",
        stack: ["C#", "2D Game Development"],
        filters: ["Creative", "Engineering"],
        categoryLabel: "Creative Tech",
        highlights: [
          "Built a complete 2D game experience for a school project.",
          "Combined technical implementation with player-facing polish.",
          "Earned a perfect score for the final output.",
        ],
        ctaLabel: "View Project",
        href: "/#contact",
        imageSrc: "/images/projects/plane.png",
        imageAlt: "2D plane game screenshot",
        visualLabel: "Arcade game interface",
        accentClassName: "from-amber-400/28 via-orange-400/20 to-slate-950",
      },
    ],
  },
  designShowcase: {
    eyebrow: "Design Showcase",
    title: "Visual work that balances clarity, personality, and commercial polish.",
    description:
      "John's design side spans app interfaces, web layouts, branding systems, and campaign visuals. The focus is always the same: communicate clearly, look elevated, and feel intentional.",
    items: [
      {
        title: "Snapps.ai Website Editor - ATP Business Web Project",
        description:
          "Latest web project focused on a cleaner editing flow for business website creation. The UI/UX prioritizes fast content control, visual clarity, and practical page-building interactions.",
        label: "Latest Web Project",
        chips: [
          "Web Design",
          "UI/UX",
          "Figma",
          "User Interface",
          "Landing Page",
          "Website Design",
        ],
        href: "https://www.behance.net/johncadungog1",
        imageSrc: "/images/projects/escafe.png",
        imageAlt: "Snapps.ai website editor style web design project",
        accentClassName: "from-sky-500/30 via-slate-800 to-slate-950",
      },
      {
        title: "Real Estate Web Design UI/UX",
        description:
          "This project showcases a modern and intuitive UI/UX design tailored for a real estate website. It emphasizes user-friendly navigation, responsive layouts, and visually appealing aesthetics, with advanced property filters, interactive map exploration, and clean property listing displays for buyers, sellers, and agents.",
        label: "REAL ESTATE",
        chips: [
          "Web Design",
          "UI/UX",
          "Figma",
          "User Interface",
          "UI Design",
          "Landing Page",
          "Website Design",
        ],
        href: "https://www.behance.net/johncadungog1",
        imageSrc: "/images/projects/real-estate.webp",
        imageAlt: "Real estate web design UI/UX project compilation preview",
        accentClassName: "from-violet-500/30 via-slate-800 to-slate-950",
      },
      {
        title: "Metro Event Web Project",
        description:
          "A dynamic event-management web design focused on seamless navigation for event discovery and promotion. Core features include an interactive event calendar, booking integration, and customizable multimedia event pages with responsive accessibility across devices.",
        label: "METROEVENT",
        chips: [
          "Web Design",
          "UI/UX",
          "Figma",
          "User Interface",
          "UI Design",
          "Landing Page",
          "Website Design",
        ],
        href: "https://www.behance.net/johncadungog1",
        imageSrc: "/images/projects/metroevent.webp",
        imageAlt: "MetroEvent web project UI/UX compilation preview",
        accentClassName: "from-teal-400/30 via-slate-800 to-slate-950",
      },
      {
        title: "ElevateMe Web Project",
        description:
          "The ElevateMe project features an AI-driven platform UI tailored for the technopreneurship process. It includes an intuitive dashboard, streamlined teacher approval workflows, and collaboration tools for student teams, built for accessibility and scalable usage.",
        label: "ELEVATEME",
        chips: [
          "Web Design",
          "UI/UX",
          "Figma",
          "User Interface",
          "UI Design",
          "Landing Page",
          "Website Design",
        ],
        href: "https://www.behance.net/johncadungog1",
        imageSrc: "/images/projects/elevateme.png",
        imageAlt: "ElevateMe web project UI/UX project compilation preview",
        accentClassName: "from-fuchsia-500/28 via-slate-800 to-slate-950",
      },
    ],
  },
  skills: {
    eyebrow: "Toolbox",
    title: "A practical mix of engineering depth, design craft, and workflow fluency.",
    description:
      "John's toolkit reflects how he works: technically grounded, visually aware, and always looking for smarter ways to deliver high-quality results.",
    groups: [
      {
        title: "Engineering",
        description:
          "Backend and frontend technologies used to build maintainable applications and interactive user experiences.",
        skills: [
          "Java",
          "Spring Boot",
          "REST APIs",
          "SQL",
          "MySQL",
          "Python",
          "C#",
          "JavaScript",
        ],
      },
      {
        title: "Design",
        description:
          "Visual and UX capabilities that support polished interfaces, better communication, and stronger product presentation.",
        skills: [
          "Figma",
          "Canva",
          "Adobe Photoshop",
          "Illustrator",
          "UI Design",
          "UX Thinking",
          "Branding",
          "Visual Design",
        ],
      },
      {
        title: "Workflow / AI",
        description:
          "Modern collaboration and productivity practices that help accelerate work without compromising quality.",
        skills: [
          "ChatGPT",
          "AI-assisted development",
          "Prompt engineering",
          "Version control",
          "Agile collaboration",
        ],
      },
    ],
  },
  values: {
    eyebrow: "Working Style",
    title: "Professional qualities that shape how John approaches every project.",
    description:
      "A strong output is not only about tools or aesthetics. It comes from process, care, collaboration, and a grounded sense of what users actually need.",
    items: [
      {
        title: "Detail-oriented",
        description:
          "Pays attention to the small interface, logic, and quality details that make work feel complete and trustworthy.",
        },
      {
        title: "Adaptable",
        description:
          "Comfortable moving between structured engineering environments, freelance creative work, and evolving project constraints.",
      },
      {
        title: "Design-aware",
        description:
          "Brings a refined sense of layout, hierarchy, and visual consistency into both product and implementation decisions.",
      },
      {
        title: "Collaborative",
        description:
          "Works well with teams, feedback loops, and shared delivery processes to move projects forward with clarity.",
      },
      {
        title: "User-focused",
        description:
          "Builds with usability and product meaning in mind, not just feature completion or technical novelty.",
      },
      {
        title: "Clean and scalable",
        description:
          "Values maintainable code, reliable structure, and AI-assisted efficiency that still preserves human creativity.",
      },
    ],
  },
  summary: {
    eyebrow: "Professional Summary",
    title: "A profile built for modern digital product work.",
    quote:
      "From UI concepts to backend architecture, John brings a rare mix of visual sensitivity and technical execution.",
    description:
      "He combines engineering best practices with a designer's eye, making him especially valuable in teams that care about both product quality and delivery quality.",
    pillars: [
      {
        title: "Product-minded engineering",
        description:
          "Translates user needs into technical solutions that stay maintainable and practical.",
      },
      {
        title: "Design-informed development",
        description:
          "Understands how layout, interaction, and brand expression influence the final user experience.",
      },
      {
        title: "Modern execution habits",
        description:
          "Uses AI and efficient workflows to accelerate work while keeping decisions intentional and quality-led.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something meaningful.",
    description:
      "If you need a full-stack software engineer, a website UI/UX designer, or both in one collaborator, John is open to freelance, product, and team opportunities.",
    availability:
      "The contact form opens a pre-filled email draft so the message can go directly into John's inbox workflow.",
    links: [
      {
        label: "Email",
        value: "johnlocay2@gmail.com",
        href: "mailto:johnlocay2@gmail.com",
      },
      {
        label: "Phone",
        value: "+63 946-247-9239",
        href: "tel:+639462479239",
      },
      {
        label: "LinkedIn",
        value: "john-cadungog-480a5430a",
        href: "https://www.linkedin.com/in/john-cadungog-480a5430a/",
      },
      {
        label: "Behance",
        value: "johncadungog1",
        href: "https://www.behance.net/johncadungog1",
      },
      {
        label: "Location",
        value: "Basak, Mandaue City, Cebu, Philippines",
        href: "https://maps.google.com/?q=Basak%20Mandaue%20City%20Cebu%20Philippines",
      },
    ],
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/john-cadungog-480a5430a/",
      },
      {
        label: "Behance",
        href: "https://www.behance.net/johncadungog1",
      },
      {
        label: "Email",
        href: "mailto:johnlocay2@gmail.com",
      },
    ],
  },
  assistant: {
    eyebrow: "Portfolio Assistant",
    title: "Ask the portfolio chatbot about John's work.",
    description:
      "This chatbot answers using John's portfolio data so visitors can quickly ask about his full-stack tech stack, UI/UX work, projects, experience, education, and contact details.",
    prompts: [
      {
        label: "Full-stack tech stack",
        question: "What is John's full-stack software engineer tech stack?",
      },
      {
        label: "UI/UX work",
        question: "Tell me about John's website UI/UX design work.",
      },
      {
        label: "Projects",
        question: "What are John's strongest software projects?",
      },
      {
        label: "Experience",
        question: "What experience does John have?",
      },
      {
        label: "Contact",
        question: "How can I contact John?",
      },
      {
        label: "Automation",
        question: "What automation tools does John use, including n8n?",
      },
    ],
  },
  automation: {
    title: "Automation Profile",
    summary:
      "John builds workflow automations that connect apps, APIs, and business steps to reduce repetitive work and speed up delivery.",
    capabilities: [
      "n8n workflow setup for triggers, branches, and multi-step automations",
      "API-based process orchestration with webhooks and scheduled jobs",
      "Automation-friendly data shaping and integration support for web products",
    ],
    tools: ["n8n", "REST APIs", "Webhooks", "JSON Transformations", "Task Automation"],
  },
} satisfies SiteContent;
