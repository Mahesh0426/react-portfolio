import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const socials = [
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/mahesh-kunwar-1b85a5301/", label: "LinkedIn" },
  { icon: FaGithub, href: "https://github.com/Mahesh0426", label: "GitHub" },
  { icon: FaEnvelope, href: "mailto:kunwarmahesh29@gmail.com", label: "Email" },
];

const Footer = () => (
  <footer className="border-t border-line">
    <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
      <p className="text-sm text-muted">
        © {new Date().getFullYear()} Mahesh Kunwar
      </p>
      <div className="flex gap-5 text-lg text-muted">
        {socials.map(({ icon: Icon, href, label }) => (
          <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
            <Icon />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
