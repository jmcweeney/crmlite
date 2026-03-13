# CRMLite User Stories — Epic E (System Integration UX)

Stories for **Epic E — System Integration UX**, aligned to [TECH-SPECS.md](./TECH-SPECS.md) with acceptance criteria and Prompt-ready blocks.

---

### E1 — Seamless Login Experience

**Screen/flow:** OAuth/SSO handoff (Epic E)

**User story**  
As a user, I want a seamless login transition between CC Connected and CRMLite, so that I can access the system without interruption.

**Epic/feature:** E1 (OAuth/SSO Handoff)

**Acceptance criteria**
- [ ] No visible login interruption under normal conditions.
- [ ] Graceful, user-friendly error state for failed OAuth handoffs.
- [ ] Design covers: loading state, error state, re-authentication prompt (technical OAuth is resolved).

**Prompt-ready**
```text
Epic E1: OAuth/SSO handoff UX — loading, success, error, re-auth. No visible login under normal flow; clear error and recovery for failures. shadcn + Tailwind.
```

---

### E2 — Auto-Assignment Notification

*(See **A2 + E2 — Auto-Assignment Clarity** under Epic A.)*

---

### E3 — HubSpot Transfer Reliability & Error Visibility

**Screen/flow:** HubSpot Contact Transfer (Epic E)

**User story**  
As a Sales Representative or Administrator, I want contacts transferred reliably from HubSpot into CC Connected, and failed or incomplete transfers to be clearly surfaced with recovery actions, so that no leads are lost and issues can be resolved before impacting the pipeline.

**Epic/feature:** E3 (HubSpot Contact Transfer — Failsafe UX)

**Acceptance criteria**
- [ ] Error states are specific (not generic “something went wrong”).
- [ ] Each error state includes a recovery action.
- [ ] Design error and confirmation UI for the transfer flow (pipeline is failsafe; design surfaces this).

**Prompt-ready**
```text
Epic E3: HubSpot contact transfer — failsafe UX. Specific error states + recovery action for each. No generic error copy. Confirmation UI for transfer. shadcn + Tailwind.
```

