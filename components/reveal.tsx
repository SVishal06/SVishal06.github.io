"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Motion components are created once, at module level. Creating them during
// render (motion.create inside the component) remounts them on every change.
const motionTags = {
  article: motion.article,
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  li: motion.li,
  p: motion.p,
  section: motion.section,
  ul: motion.ul
} as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
  as?: keyof typeof motionTags;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
  amount = 0.14,
  as = "div"
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motionTags[as];

  if (shouldReduceMotion) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}
