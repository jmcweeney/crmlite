"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

type Props = { contactId: string; contactName: string };

export function LcdLogActivity({ contactId, contactName }: Props) {
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!note.trim()) return;
    // In real app: API call to add activity (visible to Sales Rep in C4)
    setSaved(true);
    setNote("");
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">
          D3 — Log activity
        </CardTitle>
        <p className="text-muted-foreground text-xs">
          Activity you log here is visible to the referring Sales Rep (C4).
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid gap-2">
            <Label htmlFor="lcd-note">Note</Label>
            <Input
              id="lcd-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Called to schedule intro meeting"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button type="submit" disabled={!note.trim()}>
              Log activity
            </Button>
            {saved && (
              <span className="text-muted-foreground text-sm">Saved.</span>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
