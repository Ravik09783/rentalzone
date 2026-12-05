"use client";

import { motion } from "framer-motion";

// Fades and lifts content in when it scrolls into view. Wrap each card in a
// list with its own <Reveal delay={i * 0.06}> for a stagger.
export default function Reveal({ as = "div", delay = 0, y = 20, once = true, className, children, ...props }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}
