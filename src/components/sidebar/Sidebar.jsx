import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const links = [
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/mahesh-kunwar-1b85a5301/", label: "LinkedIn" },
  { icon: FaGithub, href: "https://github.com/Mahesh0426", label: "GitHub" },
  { icon: FaEnvelope, href: "mailto:kunwarmahesh29@gmail.com", label: "Email" },
];

// Slim social rail, shown on wide screens only
const Sidebar = () => (
  <div className="hidden xl:flex fixed left-8 bottom-0 z-40 flex-col items-center gap-5 text-muted">
    {links.map(({ icon: Icon, href, label }) => (
      <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="hover:text-accent hover:-translate-y-0.5 transition">
        <Icon size={18} />
      </a>
    ))}
    <span className="w-px h-24 bg-line" />
  </div>
);

export default Sidebar;
