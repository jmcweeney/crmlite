"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function EditableContactSection({
  contactId,
  childrenAges: initialAges,
  address: initialAddress,
}: {
  contactId: string;
  childrenAges: string;
  address: string;
}) {
  const [ages, setAges] = useState(initialAges);
  const [address, setAddress] = useState(initialAddress);
  const [errors, setErrors] = useState<{ ages?: string; address?: string }>({});
  const [saved, setSaved] = useState(false);

  function validate(): boolean {
    const next: { ages?: string; address?: string } = {};
    if (ages.trim().length > 0 && !/^[\d,\s]+$/.test(ages)) {
      next.ages = "Enter numbers and commas only (e.g. 6, 8, 10).";
    }
    if (address.trim().length > 0 && address.trim().length < 5) {
      next.address = "Please enter a valid address.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSave() {
    setSaved(false);
    if (!validate()) return;
    // In real app: API call to save B7, B8
    setSaved(true);
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">
          B7 & B8 — Editable contact information
        </CardTitle>
        <p className="text-muted-foreground text-xs">
          Children’s ages and address. Validate on save; errors shown inline.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="children-ages">Children’s ages</Label>
          <Input
            id="children-ages"
            value={ages}
            onChange={(e) => setAges(e.target.value)}
            placeholder="e.g. 6, 8, 10"
            className={errors.ages ? "border-destructive" : ""}
          />
          {errors.ages && (
            <p className="text-destructive text-xs">{errors.ages}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Street, City, ST ZIP"
            className={errors.address ? "border-destructive" : ""}
          />
          {errors.address && (
            <p className="text-destructive text-xs">{errors.address}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleSave}>Save</Button>
          {saved && (
            <span className="text-muted-foreground text-sm">Saved.</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
