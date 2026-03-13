"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { ContactRecord } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Props = {
  contacts: ContactRecord[];
};

type SortKey = "recent" | "stage";

export function AssignedQueue({ contacts }: Props) {
  const [sort, setSort] = useState<SortKey>("recent");

  const now = Date.now();
  const isNew = (c: ContactRecord) => {
    const assigned = new Date(c.assignedAt).getTime();
    const diffDays = (now - assigned) / (1000 * 60 * 60 * 24);
    return diffDays <= 3;
  };

  const sorted = useMemo(() => {
    const copy = [...contacts];
    if (sort === "stage") {
      return copy.sort((a, b) => a.stage.localeCompare(b.stage));
    }
    // recent: newest assigned first
    return copy.sort(
      (a, b) => new Date(b.assignedAt).getTime() - new Date(a.assignedAt).getTime()
    );
  }, [contacts, sort]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
        <span>Sort by</span>
        <div className="inline-flex gap-1 rounded-md border border-border bg-muted/40 p-0.5">
          <Button
            type="button"
            size="xs"
            variant={sort === "recent" ? "default" : "ghost"}
            onClick={() => setSort("recent")}
          >
            Recent activity
          </Button>
          <Button
            type="button"
            size="xs"
            variant={sort === "stage" ? "default" : "ghost"}
            onClick={() => setSort("stage")}
          >
            Lifecycle stage
          </Button>
        </div>
      </div>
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
          {sorted.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="h-24 text-center text-muted-foreground"
              >
                No contacts assigned. New assignments will appear here.
              </TableCell>
            </TableRow>
          ) : (
            sorted.map((c) => (
              <TableRow key={c.id}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  <Link
                    href={`/contacts/${c.id}`}
                    className="hover:underline focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
                  >
                    {c.name}
                  </Link>
                  {isNew(c) && (
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0.5">
                      New
                    </Badge>
                  )}
                </div>
              </TableCell>
                <TableCell className="text-muted-foreground">
                  {c.email}
                </TableCell>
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
    </div>
  );
}

