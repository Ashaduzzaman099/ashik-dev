
import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

interface IconWrapperProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "size-8 [&_svg]:size-4",
  md: "size-10 [&_svg]:size-[18px]",
  lg: "size-12 [&_svg]:size-5",
};

export function IconWrapper({
  children,
  size = "md",
  className,
  ...props
}: IconWrapperProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-primary",
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
