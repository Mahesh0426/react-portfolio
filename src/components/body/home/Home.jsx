import React from "react";
import { FaDownload } from "react-icons/fa";
import hero from "../../../assets/profilePicture.jpg";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="hero-glow">
    <section
      id="home"
      className="max-w-5xl mx-auto px-6 pt-28 sm:pt-36 pb-16 sm:pb-24 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_288px] gap-8 md:gap-12 items-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-md:order-2 min-w-0"
      >
        <p className="text-sm text-accent font-medium mb-4 max-md:text-center">
          Hi, I'm Mahesh Kunwar
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.1] max-md:text-center">
          I build thoughtful software for <span className="text-gradient">the web.</span>
        </h1>
        <p className="mt-5 text-base sm:text-lg text-muted leading-relaxed max-w-xl max-md:text-center max-md:mx-auto">
          Full-stack developer working with React, Node and TypeScript, with a
          growing focus on GenAI products. Based in Sydney.
        </p>
        <div className="flex flex-wrap gap-3 mt-8 max-md:justify-center">
          <a href="#projects" className="btn-primary">
            See my work
          </a>
          <a href="/mahesh_Kunwar_resume.pdf" download className="btn-ghost">
            Resume <FaDownload size={12} />
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="max-md:order-1 max-md:flex max-md:justify-center"
      >
        <img
          src={hero}
          alt="Mahesh Kunwar"
          className="w-72 h-72 max-md:w-40 max-md:h-40 object-cover rounded-full ring-1 ring-line"
        />
      </motion.div>
    </section>
    </div>
  );
};

export default Home;
