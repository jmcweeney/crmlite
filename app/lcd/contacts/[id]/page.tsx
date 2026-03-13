import Link from "next/link";
import { notFound } from "next/navigation";
import { getContactById, getLeadsForLcd } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { ReadOnlyPanel } from "@/app/contacts/[id]/read-only-panel";
import { LcdLogActivity } from "./lcd-log-activity";

export const metadata = {
  title: "Lead detail (LCD) | CRMLite",
  description: "LCD lead detail and activity logging",
};

const CURRENT_LCD_ID = "lcd1";

type PageProps = { params: Promise<{ id: string }> };

export default async function LcdContactDetailPage({ params }: PageProps) {
  const { id } = await params;
  const contact = getContactById(id);
  const assignedLeads = getLeadsForLcd(CURRENT_LCD_ID);
  const canView = contact && assignedLeads.some((l) => l.id === id);

  if (!contact || !canView) notFound();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/lcd/dashboard" aria-label="Back to LCD dashboard">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-2xl font-semibold tracking-tight">
            {contact.name}
          </h1>
          <p className="text-muted-foreground text-sm">{contact.email}</p>
        </div>
      </div>

      {/* D2 — Role-appropriate subset of detail (read-only) */}
      <ReadOnlyPanel title="D2 — Source">
        <p className="text-muted-foreground text-sm">{contact.source ?? "—"}</p>
      </ReadOnlyPanel>
      <ReadOnlyPanel title="D2 — Community history">
        <ul className="text-muted-foreground list-inside list-disc text-sm">
          {(contact.communityHistory ?? []).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
          {!(contact.communityHistory?.length) && <li>None</li>}
        </ul>
      </ReadOnlyPanel>
      <ReadOnlyPanel title="D2 — Events">
        <ul className="text-muted-foreground space-y-1 text-sm">
          {(contact.eventHistory ?? []).map((e, i) => (
            <li key={i}>
              {e.name} — {e.date} {e.attended ? "(attended)" : ""}
            </li>
          ))}
          {!(contact.eventHistory?.length) && <li>No events</li>}
        </ul>
      </ReadOnlyPanel>

      {/* D3 — LCD activity recording (visible to Sales Rep in C4) */}
      <LcdLogActivity contactId={contact.id} contactName={contact.name} />

      {/* Existing LCD activity */}
      {contact.lcdActivity?.length ? (
        <Card className="bg-muted/30 border-muted">
          <CardHeader className="pb-2">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              Activity log
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {contact.lcdActivity.map((entry, i) => (
                <li key={i} className="border-l-2 border-border pl-3">
                  <span className="font-medium">{entry.by}</span>
                  <span className="text-muted-foreground"> — {entry.date}</span>
                  <p className="text-muted-foreground mt-0.5">{entry.note}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
