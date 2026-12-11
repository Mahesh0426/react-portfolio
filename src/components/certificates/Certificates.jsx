import React from "react";
import { FaAws, FaUniversity, FaLaptopCode, FaDownload } from "react-icons/fa";
import { SiGoogle } from "react-icons/si";
import Section from "../Section";

const certificates = [
  {
    title: "Google Cloud Gen AI Academy APAC Edition, Cohort 3",
    issuer: "Google",
    issued: "Sep 2026",
    id: "2026H2S09GCGENAIAPACC3-P01129",
    verify: "https://certificate.hack2skill.com/claim/35503971a28a39dfa46bb2a41c1a013ac411110a0d30ebb0d296632d6a58a31a",
    icon: SiGoogle,
    color: "#4285F4",
    note: "Built and deployed an agentic AI system on Google Cloud Run, designing and orchestrating multi-agent workflows in a serverless environment.",
    skills: ["Generative AI Agents", "Google Cloud"],
  },
  {
    title: "Amazon Bedrock Customization, Optimization & Automation",
    issuer: "Amazon Web Services",
    issued: "Nov 2025",
    id: "WFSNJF94V7N9",
    verify: "https://www.coursera.org/account/accomplishments/verify/WFSNJF94V7N9",
    icon: FaAws,
    color: "#FF9900",
    skills: ["Amazon Bedrock", "Prompt Engineering"],
  },
  {
    title: "Generative AI Applications with Amazon Bedrock",
    issuer: "Amazon Web Services",
    issued: "Nov 2025",
    id: "D99A4G6SJXZ6",
    verify: "https://www.coursera.org/account/accomplishments/verify/D99A4G6SJXZ6",
    icon: FaAws,
    color: "#FF9900",
    skills: ["Amazon Bedrock", "Prompt Engineering", "AI Personalization"],
  },
  {
    title: "MERN Full-Stack Job-Ready Program",
    issuer: "Dented Code Academy",
    issued: "Aug 2025",
    icon: FaLaptopCode,
    color: "#F43F5E",
    skills: ["MongoDB", "Express", "React", "Node.js"],
    file: "/Mern%20Certificate.pdf",
    fileName: "Mern Certificate.pdf",
  },
  {
    title: "Generative AI and its Business Application",
    issuer: "TAFE NSW",
    issued: "Apr 2025",
    id: "eL3DkGPBpl",
    verify: "https://training.tafensw.edu.au/mod/customcert/my_certificates.php?userid=263779&certificateid=273&downloadcert=1",
    icon: FaUniversity,
    skills: ["AI in Business Strategy", "Emerging Technologies"],
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "TAFE NSW",
    issued: "Apr 2025",
    id: "J9iHPvuzOE",
    verify: "https://training.tafensw.edu.au/mod/customcert/my_certificates.php?userid=263779&certificateid=155&downloadcert=1",
    icon: FaUniversity,
    skills: ["Generative AI", "Prompt Engineering"],
  },
];

const Certificates = () => (
  <Section id="certificates" number="03" title="Certificates">
    <ul className="-mt-4">
      {certificates.map((c) => {
        const Icon = c.icon;
        return (
          <li
            key={c.title}
            className="flex gap-4 py-5 border-b border-line last:border-0"
          >
            <span
              className="w-10 h-10 shrink-0 rounded-full bg-card ring-1 ring-line flex items-center justify-center text-accent"
              style={c.color ? { color: c.color } : undefined}
            >
              <Icon size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
                <p className="font-display text-lg leading-snug">{c.title}</p>
                <p className="text-sm text-muted">{c.issued}</p>
              </div>
              <p className="text-sm text-muted">{c.issuer}</p>
              {c.note && (
                <p className="text-sm text-muted leading-relaxed mt-2">
                  {c.note}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                {c.skills.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-muted">
                {c.id && <span>Credential ID: {c.id}</span>}
                {c.verify && (
                  <a
                    href={c.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    Verify credential ↗
                  </a>
                )}
                {c.file && (
                  <a
                    href={c.file}
                    download={c.fileName}
                    className="inline-flex items-center gap-1.5 text-accent hover:underline"
                  >
                    Download certificate <FaDownload size={10} />
                  </a>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  </Section>
);

export default Certificates;
