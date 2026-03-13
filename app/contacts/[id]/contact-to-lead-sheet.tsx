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

export function ContactToLeadSheet({ open, onOpenChange, contactName }: Props) {
  const [interest, setInterest] = useState("");
  const [confirm, setConfirm] = useState(false);

  function handleSubmit() {
    if (!confirm) {
      setConfirm(true);
      return;
    }
    // In real app: API call C1
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>C1 — Contact to Lead</SheetTitle>
          <SheetDescription>
            Short form to promote {contactName} to a lead. Not a full contact edit.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="interest">Primary interest (required)</Label>
            <Input
              id="interest"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              placeholder="e.g. Foundations, Challenge"
            />
          </div>
          {confirm && (
            <p className="text-muted-foreground text-sm">
              Confirm: Convert this contact to a lead?
            </p>
          )}
        </div>
        <SheetFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!interest.trim()}>
            {confirm ? "Confirm conversion" : "Continue"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
