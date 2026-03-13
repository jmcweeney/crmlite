import { Badge } from "@/components/ui/badge";
import type { PipelineStage } from "@/lib/mock-data";

const STAGE_LABELS: Record<PipelineStage, string> = {
  contact: "Contact",
  lead: "Lead",
  qualified_lead: "Qualified Lead",
  referred_to_lcd: "Referred to LCD",
};

export function PipelineStatus({ stage }: { stage: PipelineStage }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2">
      <span className="text-muted-foreground text-sm font-medium">
        Pipeline status
      </span>
      <Badge variant="secondary" className="capitalize">
        {STAGE_LABELS[stage]}
      </Badge>
    </div>
  );
}
