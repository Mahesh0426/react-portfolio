import React from "react";
import { motion } from "framer-motion";

const Hamburger = ({ isOpen, toggleMenu }) => {
  return (
    <button onClick={toggleMenu} className="absolute right-0 top-1 z-30 sm:hidden cursor-pointer" aria-label="Menu">
      <motion.span
        animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
        className="h-0.5 bg-ink w-6 block mb-1.5"
      />
      <motion.span
        animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
        className="h-0.5 bg-ink w-6 block mb-1.5"
      />
      <motion.span
        animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
        className="h-0.5 bg-ink w-6 block mb-1.5"
      />
    </button>
  );
};

export default Hamburger;
