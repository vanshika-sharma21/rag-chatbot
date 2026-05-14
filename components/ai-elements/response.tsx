"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export interface ResponseProps {
  children: ReactNode;
  className?: string;
}

export function Response({ children, className }: ResponseProps) {
  return (
    <div className={cn("text-sm leading-relaxed", className)}>
      {children}
    </div>
  );
}
