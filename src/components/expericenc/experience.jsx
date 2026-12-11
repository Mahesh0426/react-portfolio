import React from "react";
import { assets } from "../../assets/asset";
import Section from "../Section";
import { FaDownload } from "react-icons/fa";

const Experience = () => {
  const workExp = [
    {
      icon: assets.RebbTechPhoto,
      companyName: "Rebb-Tech",
      startDate: "Nov 2024",
      endDate: "March 2025",
      position: "Full Stack Developer (internship)",
      description: `
        At Rebb-Tech, starting  my internship in  November 2024 as a full stack developer,  I have honed my expertise in building dynamic web applications using the MERN stack while working on scalable and efficient solutions.
        
        - Backend: Express.js, Node.js, JWT, Cookies, Middlewares (Joi, Auth), Cloudinary & Multer (File Uploads), Nodemailer (Emails), Passport.js, Stripe, Mongoose, MongoDB.
        
        - Frontend: HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Redux, Tailwind CSS, React Router, Axios, UI/UX Design, Shadcn/UI.
        
        - Others: RESTful APIs DevOps: AWS (S3, Elastic Beanstalk) , CI/CD Pipelines , Git & Github , Agile/Scrum (ClickUp),  Professional Development Workflows
      `,
    },
  ];

  const education = [
    {
      degree: "Master of Information Technology",
      period: "2025 – Feb 2027 (expected)",
      note: "Building an AI mentor chatbot for Launchpanion, a Melbourne-based startup.",
    },
    {
      degree: "Bachelor of Information Technology",
      period: "2022 – 2025",
      note: "Built a Personalised Recommendation Learning Management System as a major project.",
    },
  ];

  const sections = (desc) =>
    desc
      .split("- ")
      .map((t) => t.trim())
      .filter(Boolean);

  return (
    <Section id="experience" number="02" title="Experience & Education">
      {workExp.map((exp, i) => {
        const [intro, ...rest] = sections(exp.description);
        return (
          <div key={i}>
            <div className="flex flex-wrap justify-between items-start gap-3">
              <div className="flex items-center gap-4">
                <img src={exp.icon} alt="" width={56} className="rounded-full" />
                <div>
                  <p className="font-display text-xl">{exp.position}</p>
                  <p className="text-sm text-muted">{exp.companyName}</p>
                </div>
              </div>
              <p className="text-sm text-muted">
                {exp.startDate} – {exp.endDate}
              </p>
            </div>
            <p className="text-muted leading-relaxed mt-6">{intro}</p>
            <dl className="mt-6 space-y-4">
              {rest.map((section, j) => {
                const [title, ...body] = section.split(":");
                return (
                  <div key={j} className="grid sm:grid-cols-[100px_1fr] gap-1 sm:gap-6">
                    <dt className="text-sm font-medium text-accent">{title}</dt>
                    <dd className="text-sm text-muted leading-relaxed">
                      {body.join(":").trim()}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        );
      })}

      <div className="mt-12 pt-10 border-t border-line">
        <div className="flex items-center gap-4 mb-6">
          <img
            src={assets.koiLogo}
            alt="King's Own Institute"
            width={56}
            height={56}
            className="rounded-full bg-white object-contain p-0.5 ring-1 ring-line"
          />
          <div>
            <p className="font-display text-xl">King's Own Institute</p>
            <p className="text-sm text-muted">Education</p>
          </div>
        </div>
        <ul className="space-y-6">
          {education.map((edu) => (
            <li
              key={edu.degree}
              className="grid sm:grid-cols-[1fr_auto] gap-1 sm:gap-6 pl-5 border-l-2 border-line"
            >
              <div>
                <p className="font-medium">{edu.degree}</p>
                <p className="text-sm text-muted leading-relaxed mt-1">
                  {edu.note}
                </p>
              </div>
              <p className="text-sm text-muted sm:text-right">{edu.period}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 pt-10 border-t border-line">
        <div className="flex items-center gap-4 mb-6">
          <img
            src={assets.dentedLogo}
            alt="Dented Code Academy"
            width={56}
            height={56}
            className="rounded-full bg-white object-contain ring-1 ring-line"
          />
          <div>
            <p className="font-display text-xl">Dented Code Academy</p>
            <p className="text-sm text-muted">Training</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-[1fr_auto] gap-1 sm:gap-6 pl-5 border-l-2 border-line">
          <div>
            <p className="font-medium">MERN Full-Stack Job-Ready Program</p>
            <p className="text-sm text-muted leading-relaxed mt-1">
              Intensive hands-on training in MongoDB, Express, React and Node.js,
              building real-world full-stack projects.
            </p>
            <a
              href="/Mern%20Certificate.pdf"
              download="Mern Certificate.pdf"
              className="btn-ghost mt-4 !py-2 !px-4 !text-sm"
            >
              Certificate <FaDownload size={12} />
            </a>
          </div>
          <p className="text-sm text-muted sm:text-right">
            Mar 2025 – Aug 2025
            <br />6 months
          </p>
        </div>
      </div>
    </Section>
  );
};

export default Experience;
