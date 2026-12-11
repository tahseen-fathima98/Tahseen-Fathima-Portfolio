export const metrics = [
  { value: 5, suffix: "+", label: "Years building products" },
  { value: 40, suffix: "%", label: "Faster load times" },
  { value: 20, suffix: "+", label: "Shared components" },
  { value: 10, suffix: "+", label: "Client applications" },
];

export const capabilities = [
  {
    title: "Frontend systems",
    copy: "Responsive, accessible and high-performance product interfaces.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind", "Redux", "PWA"],
  },
  {
    title: "Backend & APIs",
    copy: "Reliable APIs, authentication flows and server-side integrations.",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "PostgreSQL",
      "Laravel",
      "JWT / OAuth",
    ],
  },
  {
    title: "AI integration",
    copy: "Human-centred AI features and production automation workflows.",
    skills: ["OpenAI API", "Azure OpenAI", "LLM integration", "Automation"],
  },
  {
    title: "Cloud & delivery",
    copy: "Fast, dependable releases supported by automated delivery pipelines.",
    skills: [
      "GitHub Actions",
      "Vercel",
      "Azure",
      "Netlify",
      "CI/CD",
      "Serverless",
    ],
  },
  {
    title: "Quality & collaboration",
    copy: "Maintainable systems delivered through testing and thoughtful teamwork.",
    skills: ["Jest", "Cypress", "RTL", "Agile", "JIRA", "Figma"],
  },
];

export const experience = [
  {
    company: "AllGasNoBrake",
    role: "Frontend Developer & Full-Stack Project Owner",
    period: "Dec 2024 — Present",
    place: "Remote · Working with an international product team",
    points: [
      "Work across two distinct products: AllGasNoBrake's official AI hiring platform and the internal Pillar Bridge Solutions platform.",
      "For allgasnobrake.ai, own frontend delivery across responsive product experiences, scalable component architecture and API-connected workflows.",
      "For Pillar Bridge Solutions, independently own product design, frontend, backend, database integration and deployment.",
      "Improved web performance by approximately 40% through lazy loading, code splitting and image optimisation.",
      "Built and maintained a shared design system containing 20+ reusable components.",
    ],
    projects: [
      {
        name: "AllGasNoBrake — AI Voice Agent for Enterprises",
        responsibility: "Frontend Developer",
        description:
          "Building responsive product interfaces and reusable frontend systems for an AI-powered voice agent platform for enterprises, collaborating with backend and AI teams to connect production workflows.",
        highlights: [
          "React & Next.js",
          "TypeScript",
          "Design systems",
          "REST API integration",
          "Performance optimisation",
        ],
        link: "https://allgasnobrake.ai",
      },
      {
        name: "Pillar Bridge Solutions",
        responsibility: "Sole Full-Stack Developer & Product Designer",
        description:
          "Designed and built the complete platform independently: public experience, secure role-based dashboards, intake and contact systems, approvals, analytics, document workflows, real-time messaging and integrated email tools.",
        highlights: [
          "Next.js",
          "Supabase",
          "Authentication & RBAC",
          "Gmail / Outlook OAuth",
          "Messaging",
          "Email delivery",
          "AWS S3",
          "Responsive dashboard design",
        ],
        link: "https://pillarbridgesolution.com",
      },
    ],
  },
  {
    company: "Independent",
    role: "Freelance Full Stack Developer",
    period: "Dec 2021 — Dec 2024",
    place: "India & Europe · Remote",
    points: [
      "Designed and delivered 10+ responsive web applications and SPAs from discovery through deployment.",
      "Built REST integrations, JWT and OAuth authentication, and backend data handling with Node.js and Laravel.",
      "Consistently achieved sub-two-second load times and delivered every engagement on schedule.",
    ],
  },
  {
    company: "BrandsOverMoon",
    role: "Frontend Developer Intern → Freelance Website Developer",
    period: "Jul 2021 — Apr 2022",
    place: "Remote · India",
    points: [
      "Revamped the official website, improved SEO and added interactive frontend and supporting backend features.",
      "Returned as a freelance developer to design and deliver responsive client websites end to end.",
    ],
  },
  {
    company: "Makos Infotech",
    role: "Junior Frontend Developer",
    period: "Sep — Dec 2021",
    place: "Remote · India",
    points: [
      "Redesigned and developed the official company website using PHP.",
      "Progressed from intern to a full-time role based on performance and contributed to other products in development.",
    ],
  },
  {
    company: "TechEra",
    role: "Web Development Intern",
    period: "Mar — May 2021",
    place: "Remote · India",
    points: [
      "Supported the completion and enhancement of the company website.",
      "Mentored students during practical web-development courses.",
    ],
  },
  {
    company: "The Renal Project",
    role: "Frontend Developer Intern",
    period: "Nov 2020 — Feb 2021",
    place: "Remote · India",
    points: [
      "Maintained and improved the company website using HTML, CSS, Sass, JavaScript and jQuery.",
      "Focused on mobile responsiveness, SEO and cross-browser compatibility.",
    ],
  },
  {
    company: "Tata Steel",
    role: "Frontend Developer Intern",
    period: "Nov 2019 — Feb 2020",
    place: "Jamshedpur · India",
    points: [
      "Designed and built a responsive internal help-centre website using .NET.",
      "Created a clear information architecture that worked consistently across devices and browsers.",
    ],
  },
];

export const projects = [
  {
    number: "01",
    title: "AllGasNoBrake",
    type: "AI voice agent for enterprises",
    copy: "Frontend delivery for a responsive AI voice agent, reusable systems and production API-connected workflows.",
    stack: ["Next.js", "TypeScript", "Design system"],
    live: "https://allgasnobrake.ai",
    code: "https://github.com/tahseen-fathima98",
    tone: "cyan",
  },
  {
    number: "02",
    title: "Pillar Bridge Solutions",
    type: "Full-stack operations platform",
    copy: "Sole ownership of product design, secure dashboards, backend, database, messaging, email workflows and deployment.",
    stack: ["Next.js", "Supabase", "RBAC", "AWS S3"],
    live: "https://pillarbridgesolution.com",
    code: "https://github.com/tahseen-fathima98",
    tone: "violet",
  },
  {
    number: "03",
    title: "SumQuill Desk",
    type: "AI maths tutor · web & Android",
    copy: "AI voice maths tutor with lessons, practice, calculator and graphing in 20 languages, on the web and native Android.",
    stack: ["React", "Node.js", "Kotlin", "Compose"],
    live: "https://www.sumquilldesk.study",
    code: "https://github.com/tahseen-fathima98",
    tone: "amber",
  },
  {
    number: "04",
    title: "Resumyth",
    type: "AI resume builder",
    copy: "Resume builder with PDF/DOCX import, ATS scoring, AI writing help, a freeform design canvas and exact PDF export.",
    stack: ["Next.js", "TypeScript", "OpenAI"],
    live: "https://github.com/tahseen-fathima98/smart-resume",
    code: "https://github.com/tahseen-fathima98/smart-resume",
    tone: "violet",
  },
  {
    number: "05",
    title: "Weather Watch",
    type: "Real-time weather dashboard",
    copy: "Dynamic weather data, location search, interactive forecasts and responsive information design.",
    stack: ["Next.js", "TypeScript", "REST APIs"],
    live: "https://myweatherwatch.vercel.app/",
    code: "https://github.com/fugi98/WeatherWatch",
    tone: "amber",
  },
  {
    number: "06",
    title: "Other Work",
    type: "Experiments & client products",
    copy: "A collection of private client applications, automations, integrations and interface experiments.",
    stack: ["React", "Node.js", "UI/UX"],
    live: "https://github.com/tahseen-fathima98",
    code: "https://github.com/tahseen-fathima98",
    tone: "cyan",
  },
];
