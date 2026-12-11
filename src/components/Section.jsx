import React from "react";
import { motion } from "framer-motion";

// Editorial section layout: numbered label on the left, content on the right
const Section = ({ id, number, title, children }) => (
  <section id={id} className="max-w-5xl mx-auto px-6 py-20 border-t border-line">
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
      className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-12"
    >
      <div>
        <p className="text-sm text-accent font-medium">{number}</p>
        <h2 className="font-display text-3xl font-medium mt-1">{title}</h2>
      </div>
      <div>{children}</div>
    </motion.div>
  </section>
);

export default Section;
