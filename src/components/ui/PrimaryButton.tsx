import React from "react";
import { cn } from "../../utils/cn";

interface AnimatedTextProps {
  children: string;
}

export function AnimatedText({ children }: AnimatedTextProps) {
  return (
    <span className="relative block h-[1.2em] overflow-hidden leading-[1.2em] pointer-events-none">
      <span className="flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-1/2">
        <span className="block h-[1.2em]">{children}</span>
        <span className="block h-[1.2em]" aria-hidden>
          {children}
        </span>
      </span>
    </span>
  );
}

type ButtonAs = "a" | "button";

type PrimaryButtonProps<T extends ButtonAs = "a"> = {
  as?: T;
  children: string;
  className?: string;
  size?: "sm" | "md" | "lg";
} & Omit<React.ComponentPropsWithoutRef<T>, "children" | "className" | "as">;

export default function PrimaryButton<T extends ButtonAs = "a">({
  as,
  children,
  className = "",
  size = "lg",
  ...props
}: PrimaryButtonProps<T>) {
  const Component = (as || "a") as React.ElementType;

  const sizeClasses = {
    sm: "h-8 px-5 text-xs font-medium",
    md: "h-10 px-7 text-xs sm:text-sm font-medium",
    lg: "h-12 px-9 text-sm font-medium",
  };

  const baseClasses = cn(
    "group inline-flex items-center justify-center rounded-full bg-white/80 hover:bg-white text-black leading-none transition-colors select-none",
    sizeClasses[size],
    className
  );

  return (
    <Component className={baseClasses} {...props}>
      <AnimatedText>{children}</AnimatedText>
    </Component>
  );
}
