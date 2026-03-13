import Link from "next/link";
import { getLeadsForLcd, MOCK_LCDS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "LCD Dashboard | CRMLite",
  description: "Licensed Community Director — referred leads",
};

const CURRENT_LCD_ID = "lcd1";

export default function LcdDashboardPage() {
  const leads = getLeadsForLcd(CURRENT_LCD_ID);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">LCD Dashboard</h1>
        <p className="text-muted-foreground text-sm">
          Qualified leads referred to you. Open a lead to view detail and log activity (D2, D3).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">D1 — Assigned leads</CardTitle>
          <p className="text-muted-foreground text-sm">
            Only leads explicitly referred to you. Single-click to open detail.
          </p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="text-right">Referred</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                    No leads referred to you yet.
                  </TableCell>
                </TableRow>
              ) : (
                leads.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">
                      <Link
                        href={`/lcd/contacts/${c.id}`}
                        className="hover:underline focus:outline-none focus:ring-2 focus:ring-ring rounded"
                      >
                        {c.name}
                      </Link>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{c.email}</TableCell>
                    <TableCell className="text-right text-muted-foreground text-sm">
                      {c.assignedAt}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
