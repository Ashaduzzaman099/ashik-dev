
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
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
            y: -3,
            transition: { duration: 0.2 },
          }
      }
      whileTap={
        shouldReduceMotion
          ? undefined
          : { scale: 0.99 }
      }
    >
      {children}
    </motion.div>
  );
}
