
import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";
import { Container } from "./container";

interface SectionWrapperProps
  extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  children: ReactNode;
  containerClassName?: string;
}

export function SectionWrapper({
  children,
  className,
  containerClassName,
  ...props
}: SectionWrapperProps) {
  return (
    <section
      className={cn(
        "relative py-16 sm:py-20 lg:py-24",
        className
      )}
      {...props}
    >
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
