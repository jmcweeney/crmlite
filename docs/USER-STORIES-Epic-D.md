# CRMLite User Stories — Epic D (Licensed Community Director Interface)

Stories for **Epic D — Licensed Community Director Interface**, aligned to [TECH-SPECS.md](./TECH-SPECS.md) with acceptance criteria and Prompt-ready blocks.

---

### D1 — Receive Referred Leads

**Screen/flow:** LCD Dashboard / Queue (Epic D)

**User story**  
As a Licensed Community Director, I want to see all qualified leads referred to me, so that I can manage next-stage engagement efficiently.

**Epic/feature:** D1 (LCD Assigned Lead Queue)

**Acceptance criteria**
- [ ] LCD sees only leads explicitly assigned/referred to them — no access to other LCDs’ queues.
- [ ] Interface approach (separate module vs role-switched view) per CC-approved recommendation.

**Prompt-ready**
```text
Epic D1: LCD Assigned Lead Queue — only leads referred to the logged-in LCD. No other LCDs’ data. Approach per approved LCD UX recommendation. shadcn + Tailwind.
```

---

### D2–D3 — LCD Lead Detail & Activity Recording

**Screen/flow:** LCD Lead Detail (Epic D)

**User story**  
As a Licensed Community Director, I want to view assigned lead detail and log activity and updates on those leads, so that progress is documented and visible to the referring Sales Representative.

**Epic/feature:** D2 (LCD Lead Detail), D3 (LCD Activity Recording)

**Acceptance criteria**
- [ ] D2: Lead detail view is role-appropriate subset of Epic B (no fields LCD shouldn’t see).
- [ ] D3: Mechanism to log activity; activity visible to referring Sales Rep in C4 in real time.
- [ ] LCD sees only assigned leads.

**Prompt-ready**
```text
Epic D2–D3: LCD Lead Detail (role-appropriate subset of B) and LCD Activity Recording. Activity visible to Sales Rep in C4. shadcn + Tailwind.
```

