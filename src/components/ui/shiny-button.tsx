import type React from "react";
import { cn } from "@/lib/utils";

export interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

/** Skillora's animated blue-gradient CTA button. Styling lives in styles.css so it works with Vite. */
export function ShinyButton({ children, className, type = "button", ...props }: ShinyButtonProps) {
  return (
    <button type={type} className={cn("shiny-cta", className)} {...props}>
      {children}
    </button>
  );
}
