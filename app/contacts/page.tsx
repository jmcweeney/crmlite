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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ContactsStageFilter } from "./contacts-stage-filter";

export const metadata = {
  title: "Contacts | CRMLite",
  description: "Your assigned contacts and leads — lifecycle and ownership",
};

type PageProps = { searchParams: Promise<{ stage?: string }> };

export default async function ContactsPage({ searchParams }: PageProps) {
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
        <h1 className="text-2xl font-semibold tracking-tight">Contacts</h1>
        <p className="text-muted-foreground text-sm">
          Your assigned contacts and leads. Every record has a clear owner and a place in the lifecycle. Open a row for detail and lifecycle actions.
        </p>
      </div>

      {/* Lifecycle: Contact → Lead → Qualified Lead → Referred to LCD */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Lifecycle</CardTitle>
          <p className="text-muted-foreground text-sm">
            Contact → Lead → Qualified Lead → Referred to LCD. Filter by stage below.
          </p>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<div className="flex flex-wrap gap-3 h-14 items-center text-muted-foreground text-sm">Loading…</div>}>
            <div className="flex flex-wrap gap-3">
              {PIPELINE_STAGES.map(({ id, label }) => (
                <ContactsStageFilter key={id} stage={id as PipelineStage}>
                  <div className="flex min-w-[140px] cursor-pointer flex-col rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent/50">
                    <span className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
                      {label}
                    </span>
                    <span className="mt-1 text-2xl font-semibold tabular-nums">
                      {stageCounts[id as PipelineStage]}
                    </span>
                  </div>
                </ContactsStageFilter>
              ))}
            </div>
          </Suspense>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All contacts & leads</CardTitle>
          <p className="text-muted-foreground text-sm">
            Single-click a name to open the full detail view and lifecycle actions.
          </p>
        </CardHeader>
        <CardContent>
          <ContactsTable contacts={contacts} />
        </CardContent>
      </Card>
    </div>
  );
}

function ContactsTable({
  contacts,
}: {
  contacts: Awaited<ReturnType<typeof getContactsByStage>>;
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Stage</TableHead>
          <TableHead className="text-right">Assigned</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {contacts.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
              No contacts in this view. Change the stage filter or check your assignments.
            </TableCell>
          </TableRow>
        ) : (
          contacts.map((c) => (
            <TableRow key={c.id}>
              <TableCell className="font-medium">
                <Link
                  href={`/contacts/${c.id}`}
                  className="hover:underline focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
                >
                  {c.name}
                </Link>
              </TableCell>
              <TableCell className="text-muted-foreground">{c.email}</TableCell>
              <TableCell>
                <Badge variant="secondary" className="capitalize">
                  {c.stage.replace("_", " ")}
                </Badge>
              </TableCell>
              <TableCell className="text-right text-muted-foreground text-sm">
                {c.assignedAt}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
