import React from "react";
import Section from "../Section";

const stats = [
  { value: "IT", label: "Graduate" },
  { value: "1+", label: "Years coding" },
  { value: "10+", label: "Projects" },
];

function AboutMe() {
  return (
    <Section id="about" number="01" title="About">
      <div className="space-y-4 text-muted leading-relaxed">
        <p className="text-xl text-ink font-display leading-snug">
          I’m a full-stack developer and GenAI enthusiast who builds scalable,
          well-structured products with a smooth, reliable experience.
        </p>
        <p>
          I work with TypeScript, React, Express, MongoDB, Python and tools like
          the OpenAI SDK, LangChain and LangGraph. My latest project is{" "}
          <a
            href="https://gyanbookllm.maheshkunwar.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline underline-offset-4 decoration-line hover:decoration-accent hover:text-accent transition-colors"
          >
            GyanBook LM
          </a>
          , an AI research and learning assistant inspired by NotebookLM. You
          can upload PDFs, websites and YouTube videos, then chat with them and
          get cited answers, plus summaries, flashcards and quizzes. Before
          that I built a persona-based AI system, a chat-with-YouTube-video
          tool, a CLI website cloner and a mini Cursor project.
        </p>
        <p>
          My background in Information Technology shapes how I work: clean
          architecture, practical automation and solutions that can grow over
          time. I’m open to new opportunities and collaborations.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-line">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-3xl">{s.value}</p>
            <p className="text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default AboutMe;
