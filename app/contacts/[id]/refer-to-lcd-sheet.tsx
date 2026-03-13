"use client";

import { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MOCK_LCDS } from "@/lib/mock-data";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contactName: string;
};

export function ReferToLcdSheet({ open, onOpenChange, contactName }: Props) {
  const [lcdId, setLcdId] = useState<string>("");
  const [confirm, setConfirm] = useState(false);
  const [selectedCommunity, setSelectedCommunity] = useState<
    { id: string; name: string; city: string; state: string } | null
  >(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem("crmlite-selected-community");
    if (!raw) {
      setSelectedCommunity(null);
      return;
    }
    try {
      setSelectedCommunity(JSON.parse(raw));
    } catch {
      setSelectedCommunity(null);
    }
  }, [open]);

  function handleSubmit() {
    if (!confirm) {
      setConfirm(true);
      return;
    }
    // In real app: API call C3
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>C3 — Refer to LCD</SheetTitle>
          <SheetDescription>
            Select a Licensed Community Director and confirm referral for {contactName}.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label>Select LCD</Label>
            <Select value={lcdId} onValueChange={setLcdId}>
              <SelectTrigger>
                <SelectValue placeholder="Choose LCD" />
              </SelectTrigger>
              <SelectContent>
                {MOCK_LCDS.map((lcd) => (
                  <SelectItem key={lcd.id} value={lcd.id}>
                    {lcd.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {selectedCommunity && (
            <div className="rounded-md border border-dashed border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
              <div className="font-medium text-foreground">
                Suggested community from search
              </div>
              <div>
                {selectedCommunity.name} — {selectedCommunity.city},{" "}
                {selectedCommunity.state}
              </div>
              <div>
                Use this when discussing options and confirming referral
                destination.
              </div>
            </div>
          )}
          {confirm && (
            <p className="text-muted-foreground text-sm">
              Confirm: Refer this qualified lead to the selected LCD?
            </p>
          )}
        </div>
        <SheetFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!lcdId}>
            {confirm ? "Confirm referral" : "Continue"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
