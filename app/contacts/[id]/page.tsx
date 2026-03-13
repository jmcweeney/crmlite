import Link from "next/link";
import { notFound } from "next/navigation";
import { getContactById } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { PipelineStatus } from "./pipeline-status";
import { ReadOnlyPanel } from "./read-only-panel";
import { EditableContactSection } from "./editable-contact-section";
import { LeadLifecycleActions } from "./lead-lifecycle-actions";
import { LcdActivityPanel } from "./lcd-activity-panel";

export const metadata = {
  title: "Contact detail | CRMLite",
  description: "Contact / lead detail view",
};

type PageProps = { params: Promise<{ id: string }> };

export default async function ContactDetailPage({ params }: PageProps) {
  const { id } = await params;
  const contact = getContactById(id);
  if (!contact) notFound();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard" aria-label="Back to dashboard">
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

      {/* B9 — Pipeline Status: persistent, visible without scrolling on desktop */}
      <PipelineStatus stage={contact.stage} />

      {/* Epic C — Lead lifecycle actions (C1, C2, C3, C5) */}
      <LeadLifecycleActions
        contactId={contact.id}
        contactName={contact.name}
        stage={contact.stage}
        isLcdCandidate={contact.isLcdCandidate}
      />

      {/* C4 — LCD activity when referred (read-only for Sales Rep) */}
      {contact.stage === "referred_to_lcd" && contact.lcdActivity?.length ? (
        <LcdActivityPanel activity={contact.lcdActivity} />
      ) : null}

      {/* B7, B8 — Editable: children's ages, address (validate on save, inline errors) */}
      <EditableContactSection
        contactId={contact.id}
        childrenAges={contact.childrenAges ?? ""}
        address={contact.address ?? ""}
      />

      {/* B1–B4 — Read-only panels */}
      <ReadOnlyPanel title="B1 — Source History">
        <p className="text-muted-foreground text-sm">
          {contact.source ?? "—"}
        </p>
      </ReadOnlyPanel>
      <ReadOnlyPanel title="B2 — Community History">
        <ul className="text-muted-foreground list-inside list-disc text-sm">
          {(contact.communityHistory ?? []).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
          {!(contact.communityHistory?.length) && <li>None</li>}
        </ul>
      </ReadOnlyPanel>
      <ReadOnlyPanel title="B3 — Event Registration & Attendance">
        <ul className="text-muted-foreground space-y-1 text-sm">
          {(contact.eventHistory ?? []).map((e, i) => (
            <li key={i}>
              {e.name} — {e.date}
              {e.attended ? " (attended)" : " (registered)"}
            </li>
          ))}
          {!(contact.eventHistory?.length) && <li>No events</li>}
        </ul>
      </ReadOnlyPanel>
      <ReadOnlyPanel title="B4 — Email Communication History">
        <ul className="text-muted-foreground space-y-1 text-sm">
          {(contact.emailHistory ?? []).map((e, i) => (
            <li key={i}>
              {e.subject} — {e.date}
            </li>
          ))}
          {!(contact.emailHistory?.length) && <li>No emails</li>}
        </ul>
      </ReadOnlyPanel>

      {/* B5 — CC Website Activity: empty state + pagination pattern */}
      <ReadOnlyPanel title="B5 — CC Website Activity (HubSpot)">
        {!(contact.websiteActivity?.length) ? (
          <p className="text-muted-foreground text-sm">
            No website activity yet. Data is keyed to this contact’s email.
          </p>
        ) : (
          <ul className="text-muted-foreground space-y-1 text-sm">
            {contact.websiteActivity.map((a, i) => (
              <li key={i}>
                {a.page} — {a.date}
              </li>
            ))}
          </ul>
        )}
      </ReadOnlyPanel>

      {/* B6 — Bookstore Purchase Activity: empty state */}
      <ReadOnlyPanel title="B6 — Bookstore Purchase Activity">
        {!(contact.bookstorePurchases?.length) ? (
          <p className="text-muted-foreground text-sm">
            No purchases yet. Data is keyed to this contact’s email.
          </p>
        ) : (
          <ul className="text-muted-foreground space-y-1 text-sm">
            {contact.bookstorePurchases.map((p, i) => (
              <li key={i}>
                {p.item} — {p.date} — {p.amount}
              </li>
            ))}
          </ul>
        )}
      </ReadOnlyPanel>
    </div>
  );
}
