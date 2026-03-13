import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { LcdActivityEntry } from "@/lib/mock-data";

export function LcdActivityPanel({
  activity,
}: {
  activity: LcdActivityEntry[];
}) {
  return (
    <Card className="bg-muted/30 border-muted">
      <CardHeader className="pb-2">
        <CardTitle className="text-muted-foreground text-sm font-medium">
          C4 — LCD activity (read-only)
        </CardTitle>
        <p className="text-muted-foreground text-xs">
          Activity logged by the assigned LCD. Visible to you as the referring Sales Rep.
        </p>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 text-sm">
          {activity.map((entry, i) => (
            <li key={i} className="border-l-2 border-border pl-3">
              <span className="font-medium">{entry.by}</span>
              <span className="text-muted-foreground"> — {entry.date}</span>
              <p className="text-muted-foreground mt-0.5">{entry.note}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
