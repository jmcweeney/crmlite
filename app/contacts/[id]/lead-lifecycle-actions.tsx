"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { PipelineStage } from "@/lib/mock-data";
import { ContactToLeadSheet } from "./contact-to-lead-sheet";
import { LeadToQualifiedSheet } from "./lead-to-qualified-sheet";
import { ReferToLcdSheet } from "./refer-to-lcd-sheet";
import { LcdCandidateSheet } from "./lcd-candidate-sheet";

type Props = {
  contactId: string;
  contactName: string;
  stage: PipelineStage;
  isLcdCandidate?: boolean;
};

export function LeadLifecycleActions({
  contactId,
  contactName,
  stage,
  isLcdCandidate,
}: Props) {
  const [c1Open, setC1Open] = useState(false);
  const [c2Open, setC2Open] = useState(false);
  const [c3Open, setC3Open] = useState(false);
  const [c5Open, setC5Open] = useState(false);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {stage === "contact" && (
          <Button onClick={() => setC1Open(true)}>
            Convert to Lead (C1)
          </Button>
        )}
        {stage === "lead" && (
          <Button onClick={() => setC2Open(true)}>
            Promote to Qualified Lead (C2)
          </Button>
        )}
        {stage === "qualified_lead" && !isLcdCandidate && (
          <Button onClick={() => setC3Open(true)}>
            Refer to LCD (C3)
          </Button>
        )}
        {isLcdCandidate && (
          <Button variant="secondary" onClick={() => setC5Open(true)}>
            Transition to Support Leader (C5)
          </Button>
        )}
      </div>

      <ContactToLeadSheet
        open={c1Open}
        onOpenChange={setC1Open}
        contactName={contactName}
      />
      <LeadToQualifiedSheet
        open={c2Open}
        onOpenChange={setC2Open}
        contactName={contactName}
      />
      <ReferToLcdSheet
        open={c3Open}
        onOpenChange={setC3Open}
        contactName={contactName}
      />
      <LcdCandidateSheet
        open={c5Open}
        onOpenChange={setC5Open}
        contactName={contactName}
      />
    </>
  );
}
