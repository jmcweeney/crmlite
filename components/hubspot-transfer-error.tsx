"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type TransferErrorType = "rate_limit" | "duplicate" | "validation" | null;

const ERROR_CONFIG: Record<
  NonNullable<TransferErrorType>,
  { title: string; description: string; action: string }
> = {
  rate_limit: {
    title: "Transfer paused",
    description:
      "HubSpot rate limit reached. Transfers will resume automatically in a few minutes. You can retry now or wait.",
    action: "Retry transfer",
  },
  duplicate: {
    title: "Contact already in CRMLite",
    description:
      "This contact exists in CRMLite. No duplicate was created. Open the existing record or skip.",
    action: "Open existing contact",
  },
  validation: {
    title: "Invalid contact data",
    description:
      "Required fields are missing for this contact. Fix the record in HubSpot and try again, or skip.",
    action: "Skip and continue",
  },
};

/** E3 — HubSpot transfer failsafe: specific error + recovery action (not generic "something went wrong") */
export function HubSpotTransferErrorDemo() {
  const [error, setError] = useState<TransferErrorType>(null);

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setError("rate_limit")}
        className="text-muted-foreground"
      >
        E3: Simulate transfer error
      </Button>
      <AlertDialog open={!!error} onOpenChange={(open) => !open && setError(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {error ? ERROR_CONFIG[error].title : "Transfer issue"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {error ? ERROR_CONFIG[error].description : "Something went wrong."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Dismiss</AlertDialogCancel>
            <AlertDialogAction onClick={() => setError(null)}>
              {error ? ERROR_CONFIG[error].action : "OK"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
