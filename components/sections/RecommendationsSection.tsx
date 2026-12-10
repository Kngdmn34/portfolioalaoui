"use client";

import { motion, useReducedMotion } from "framer-motion";
import { recommendations } from "@/data/content";

const list = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

export function RecommendationsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={list}
      initial={reducedMotion ? false : "hidden"}
      animate="show"
      className="border-y border-hairline"
    >
      {recommendations.map((rec) => (
        <motion.figure
          key={rec.name}
          variants={item}
          className="grid gap-3 border-b border-hairline py-5 last:border-b-0 md:grid-cols-[150px_1fr] md:gap-6"
        >
          <figcaption>
            <h2 className="text-[13px] font-medium leading-tight text-ink-primary">
              {rec.name}
            </h2>
            {rec.role && (
              <p className="mt-1 text-[12px] leading-relaxed text-ink-faint">
                {rec.role}
              </p>
            )}
          </figcaption>
          <blockquote className="max-w-[68ch] text-[13px] leading-relaxed text-ink-secondary">
            “{rec.comment}”
          </blockquote>
        </motion.figure>
      ))}
    </motion.div>
  );
}
