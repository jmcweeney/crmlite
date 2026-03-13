import Link from "next/link";
import { Suspense } from "react";
import {
  getContactsByStage,
  getStageCounts,
  PIPELINE_STAGES,
  type PipelineStage,
} from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DashboardQueue } from "./dashboard-queue";
import { HubSpotTransferErrorDemo } from "@/components/hubspot-transfer-error";
import { CommunitySearch } from "./community-search";
import { AssignedQueue } from "./assigned-queue";

export const metadata = {
  title: "Dashboard | CRMLite",
  description: "Sales Representative dashboard — assigned contacts and pipeline",
};

type PageProps = { searchParams: Promise<{ stage?: string }> };

export default async function DashboardPage({ searchParams }: PageProps) {
  const { stage: stageParam } = await searchParams;
  const filterStage =
    stageParam && PIPELINE_STAGES.some((s) => s.id === stageParam)
      ? (stageParam as PipelineStage)
      : null;
  const stageCounts = getStageCounts();
  const contacts = getContactsByStage(filterStage);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm">
          Your assigned contacts and leads. Click a stage to filter, or open a
          record for detail.
        </p>
        <div className="mt-2">
          <HubSpotTransferErrorDemo />
        </div>
      </div>

      {/* Epic A2 — Pipeline Stage View: visual stages with counts, actionable */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pipeline</CardTitle>
          <p className="text-muted-foreground text-sm">
            Contact → Lead → Qualified Lead → Referred to LCD
          </p>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<div className="flex flex-wrap gap-3 h-20 items-center text-muted-foreground text-sm">Loading pipeline…</div>}>
            <div className="flex flex-wrap gap-3">
              {PIPELINE_STAGES.map(({ id, label }) => (
                <DashboardQueue key={id} stage={id as PipelineStage}>
                  <div className="flex min-w-[140px] cursor-pointer flex-col rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent/50">
                    <span className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
                      {label}
                    </span>
                    <span className="mt-1 text-2xl font-semibold tabular-nums">
                      {stageCounts[id as PipelineStage]}
                    </span>
                  </div>
                </DashboardQueue>
              ))}
            </div>
          </Suspense>
        </CardContent>
      </Card>

      {/* Epic A1 — Assigned Contact/Lead Queue; A3 — single-click to detail; sort/filter controls */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Assigned contacts & leads</CardTitle>
          <p className="text-muted-foreground text-sm">
            Single-click a row to open the full detail view.
          </p>
        </CardHeader>
        <CardContent>
          <AssignedQueue contacts={contacts} />
        </CardContent>
      </Card>

      {/* A4 — Proximity-based Community Search */}
      <CommunitySearch />
    </div>
  );
}
