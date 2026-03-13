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

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contactName: string;
};

export function LcdCandidateSheet({ open, onOpenChange, contactName }: Props) {
  const [confirm, setConfirm] = useState(false);

  function handleSubmit() {
    if (!confirm) {
      setConfirm(true);
      return;
    }
    // In real app: API call C5
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>C5 — LCD Candidate to Support Leader</SheetTitle>
          <SheetDescription>
            Transition {contactName} to Support Leader. Only available for qualified LCD candidates.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
          {confirm ? (
            <p className="text-muted-foreground text-sm">
              Confirm: Complete transition to Support Leader?
            </p>
          ) : (
            <p className="text-muted-foreground text-sm">
              This action documents the progression from LCD candidate to Support Leader.
            </p>
          )}
        </div>
        <SheetFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {confirm ? "Confirm transition" : "Continue"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
