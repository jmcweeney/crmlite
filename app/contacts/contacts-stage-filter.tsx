"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { PipelineStage } from "@/lib/mock-data";

export function ContactsStageFilter({
  stage,
  children,
}: {
  stage: PipelineStage;
  children: React.ReactNode;
}) {
  const searchParams = useSearchParams();
  const current = searchParams.get("stage");
  const isActive = current === stage;

  return (
    <Link
      href={current === stage ? "/contacts" : `/contacts?stage=${stage}`}
      className={isActive ? "ring-2 ring-primary rounded-lg" : ""}
    >
      {children}
    </Link>
  );
}
