"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contactName: string;
};

export function LeadToQualifiedSheet({ open, onOpenChange, contactName }: Props) {
  const [criteria, setCriteria] = useState("");
  const [confirm, setConfirm] = useState(false);

  function handleSubmit() {
    if (!confirm) {
      setConfirm(true);
      return;
    }
    // In real app: API call C2
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>C2 — Lead to Qualified Lead</SheetTitle>
          <SheetDescription>
            Record qualifying criteria and confirm promotion for {contactName}.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="criteria">Qualifying criteria</Label>
            <Input
              id="criteria"
              value={criteria}
              onChange={(e) => setCriteria(e.target.value)}
              placeholder="e.g. Attended open house, expressed intent"
            />
          </div>
          {confirm && (
            <p className="text-muted-foreground text-sm">
              Confirm: Promote this lead to qualified lead?
            </p>
          )}
        </div>
        <SheetFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {confirm ? "Confirm promotion" : "Continue"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
