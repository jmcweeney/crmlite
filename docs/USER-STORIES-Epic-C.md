# CRMLite User Stories — Epic C (Lead Lifecycle Workflow)

Stories for **Epic C — Lead Lifecycle Workflow**, aligned to [TECH-SPECS.md](./TECH-SPECS.md) with acceptance criteria and Prompt-ready blocks.

---

### C1 — Contact to Lead Conversion

**Screen/flow:** Lead Lifecycle — Contact → Lead (Epic C)

**User story**  
As a Sales Representative, I want to convert a contact into a lead via a short form, so that I can formally move them into the active sales process without re-entering the full record.

**Epic/feature:** C1 (Contact → Lead conversion)

**Acceptance criteria**
- [ ] Short, abbreviated form only — not the full contact edit screen.
- [ ] Conversion is a discrete, confirmable action (confirmation step).
- [ ] Reversible-by-design where applicable.

**Layout:** Modal or side panel with minimal fields + primary CTA + cancel.

**Prompt-ready**
```text
Epic C1: Contact → Lead conversion. Short form only (abbreviated), not full contact edit. Discrete action with confirmation step. Use shadcn Form + Dialog/Sheet. shadcn + Tailwind.
```

---

### C2 — Lead Qualification

**Screen/flow:** Lead Lifecycle — Lead → Qualified Lead (Epic C)

**User story**  
As a Sales Representative, I want to promote a lead to qualified lead when criteria are met, so that only viable prospects move forward.

**Epic/feature:** C2 (Lead → Qualified Lead)

**Acceptance criteria**
- [ ] Action to promote lead to qualified status; include qualifying criteria input and confirmation flow.
- [ ] Discrete, confirmable action (not a silent field update).

**Prompt-ready**
```text
Epic C2: Lead → Qualified Lead. Qualifying criteria input + confirmation flow. Discrete, confirmable action. shadcn + Tailwind.
```

---

### C3 — Referral to LCD

**Screen/flow:** Lead Lifecycle — Qualified Lead → LCD (Epic C)

**User story**  
As a Sales Representative, I want to refer a qualified lead to a Licensed Community Director with LCD selection and confirmation, so that ownership transfers clearly to the next-stage role.

**Epic/feature:** C3 (Qualified Lead Referral to LCD)

**Acceptance criteria**
- [ ] LCD selection from an available list.
- [ ] Referral confirmation screen before submit.
- [ ] Discrete, confirmable action.

**Prompt-ready**
```text
Epic C3: Qualified Lead → LCD referral. LCD selection (list) + referral confirmation screen. Discrete, confirmable action. shadcn + Tailwind.
```

---

### C4 — Post-Referral Visibility (Sales Rep View of LCD Activity)

**Screen/flow:** Contact/Lead Detail — referred lead (Epic C)

**User story**  
As a Sales Representative, I want to retain read-only visibility into activity on a referred lead, so that I remain informed without interfering with LCD ownership.

**Epic/feature:** C4 (Sales Rep view of LCD activity)

**Acceptance criteria**
- [ ] Read-only view of LCD activity on the referred lead.
- [ ] No editing of LCD activity from the Sales Rep view.
- [ ] Activity recorded by LCD (D3) visible here in real time.

**Prompt-ready**
```text
Epic C4: Sales Rep read-only view of LCD activity on referred lead. No edit. Data from D3. shadcn + Tailwind.
```

---

### C5 — LCD Candidate Transition

**Screen/flow:** Lead Lifecycle — LCD candidate → Support Leader (Epic C)

**User story**  
As a Sales Representative, I want to transition a qualified LCD candidate to a Support Leader, so that recruiting progression is clearly documented.

**Epic/feature:** C5 (Qualified LCD candidate → Support Leader)

**Acceptance criteria**
- [ ] Accessible only from a qualified LCD candidate record — not from general contact/lead records.
- [ ] Discrete, confirmable transition action.

**Prompt-ready**
```text
Epic C5: Qualified LCD candidate → Support Leader transition. Only from LCD candidate record; not from general contact/lead. Discrete, confirmable action. shadcn + Tailwind.
```

