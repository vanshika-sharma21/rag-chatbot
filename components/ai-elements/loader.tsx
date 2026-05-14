"use client";

import { Spinner } from "@/components/ui/spinner";

export interface LoaderProps {
  className?: string;
}

export function Loader({ className }: LoaderProps) {
  return (
    <div className={className}>
      <Spinner className="size-5" />
    </div>
  );
}
