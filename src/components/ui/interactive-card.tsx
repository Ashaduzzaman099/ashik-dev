
"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type InteractiveCardProps = {
  children: ReactNode;
  className?: string;
};

export function InteractiveCard({
  children,
  className,
}: InteractiveCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="rest"
      whileHover={shouldReduceMotion ? undefined : "hover"}
      whileTap={shouldReduceMotion ? undefined : "tap"}
      animate="rest"
      variants={{
        rest: {
          y: 0,
          boxShadow: "0 0 0 rgba(64, 217, 154, 0)",
          borderColor: "rgba(38, 52, 65, 1)",
        },
        hover: {
          y: -5,
          boxShadow: "0 12px 35px rgba(64, 217, 154, 0.09)",
          borderColor: "rgba(64, 217, 154, 0.45)",
          transition: { duration: 0.22, ease: "easeOut" },
        },
        tap: {
          scale: 0.985,
          transition: { duration: 0.12 },
        },
      }}
    >
      <div className={className}>
        {children}
      </div>
    </motion.div>
  );
}
