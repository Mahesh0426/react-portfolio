import React from "react";
import Section from "../Section";
import { FaDatabase, FaRobot, FaProjectDiagram } from "react-icons/fa";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiSocketdotio,
  SiOpenai,
  SiGooglegemini,
  SiVercel,
  SiDocker,
  SiNginx,
  SiGithubactions,
  SiAmazonwebservices,
  SiGit,
  SiVite,
  SiKubernetes,
  SiLangchain,
} from "react-icons/si";

// color: brand color, or undefined to follow the theme text color
const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss3, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "shadcn/ui", icon: SiShadcnui },
    ],
  },
  {
    title: "Backend & Data",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Prisma", icon: SiPrisma },
      { name: "Socket.io", icon: SiSocketdotio },
    ],
  },
  {
    title: "AI",
    items: [
      { name: "OpenAI API", icon: SiOpenai },
      { name: "Gemini API", icon: SiGooglegemini, color: "#8E75B2" },
      { name: "Vercel AI SDK", icon: SiVercel },
      { name: "LangChain", icon: SiLangchain, color: "#1C9C8C" },
      { name: "LangGraph", icon: FaProjectDiagram, color: "#1C9C8C" },
      { name: "RAG", icon: FaRobot },
      { name: "Vector DB ", icon: FaDatabase, color: "#1C17FF" },
    ],
  },
  {
    title: "DevOps & Tools",
    items: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Nginx", icon: SiNginx, color: "#009639" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
      { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "Vite", icon: SiVite, color: "#A855F7" },
    ],
  },
  {
    title: "Learning",
    dashed: true,
    items: [
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
      { name: "AI agents", icon: SiLangchain, color: "#1C9C8C" },
    ],
  },
];

const Skills = () => {
  return (
    <Section id="skills" number="04" title="Skills">
      <div className="-mt-5">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid sm:grid-cols-[130px_1fr] gap-3 sm:gap-6 py-5 border-b border-line last:border-0"
          >
            <p className="text-sm font-medium text-accent pt-1.5">
              {group.title}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.items.map(({ name, icon: Icon, color }) => (
                <span
                  key={name}
                  className={`inline-flex items-center gap-2 rounded-full pl-3 pr-3.5 py-1.5 text-sm ${
                    group.dashed
                      ? "border border-dashed border-[var(--dash)]"
                      : "bg-card border border-line"
                  }`}
                >
                  <Icon size={15} style={color ? { color } : undefined} />
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
