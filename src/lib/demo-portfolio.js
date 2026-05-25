import { normalizeTheme } from "@/utils/theme";

const baseDemoPortfolio = {
  id: "demo-portfolio",
  userId: "demo-user",
  username: "demo",
  name: "Ava Carter",
  title: "Product Engineer",
  bio: "I build fast, accessible web products that combine sharp UX with reliable backend systems.",
  profileImage: "",
  skills: ["Next.js", "React", "Node.js", "MongoDB", "TypeScript", "UX Engineering"],
  experience: [
    {
      id: "demo-exp-1",
      company: "Northstar Labs",
      role: "Senior Frontend Engineer",
      startDate: "Jan 2023",
      endDate: "Present",
      description: "Led dashboard redesign that improved activation by 22% across enterprise accounts.",
    },
    {
      id: "demo-exp-2",
      company: "CloudSprint",
      role: "Full-Stack Engineer",
      startDate: "Mar 2020",
      endDate: "Dec 2022",
      description: "Built internal CMS and API tooling used by 8 product squads.",
    },
  ],
  projects: [
    {
      id: "demo-project-1",
      name: "Flowboard",
      description: "A collaborative project planning board for distributed teams.",
      techStack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
      projectUrl: "https://example.com",
      repoUrl: "https://github.com/example/flowboard",
      image: "",
    },
    {
      id: "demo-project-2",
      name: "InsightPulse",
      description: "Real-time analytics dashboards for product and growth teams.",
      techStack: ["React", "Node.js", "MongoDB"],
      projectUrl: "",
      repoUrl: "",
      image: "",
    },
  ],
  education: [
    {
      id: "demo-edu-1",
      school: "State University",
      degree: "B.S. Computer Science",
      startDate: "2015",
      endDate: "2019",
      description: "Focus on software engineering and human-computer interaction.",
    },
  ],
  socialLinks: {
    github: "https://github.com/example",
    linkedin: "https://linkedin.com",
    twitter: "",
    website: "https://example.com",
  },
  theme: normalizeTheme({
    backgroundColor: "#0b1020",
    textColor: "#f8fafc",
    accentColor: "#22d3ee",
    fontFamily: "Space Grotesk",
  }),
  createdAt: null,
  updatedAt: null,
};

export function getDemoPortfolio() {
  return JSON.parse(JSON.stringify(baseDemoPortfolio));
}
