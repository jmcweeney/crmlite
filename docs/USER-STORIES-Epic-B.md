# CRMLite User Stories — Epic B (Contact / Lead Detail View)

Stories for **Epic B — Contact / Lead Detail View**, aligned to [TECH-SPECS.md](./TECH-SPECS.md) with acceptance criteria and Prompt-ready blocks.

---

### B1–B4 — View Contact & Engagement History (Source, Community, Events, Email)

**Screen/flow:** Contact/Lead Detail (Epic B)

**User story**  
As a Sales Representative, I want to see prior source, community, and event history plus email communication for a contact or lead, so that I understand their background before engaging.

**Epic/feature:** B1 (Source History), B2 (Community History), B3 (Event Registration & Attendance), B4 (Email Communication History)

**Acceptance criteria**
- [ ] Four read-only panels: Source History, Community History, Event Registration & Attendance, Email Communication History.
- [ ] Read-only panels are clearly distinguished visually from editable areas.
- [ ] Desktop: usable without excessive scrolling where possible; tablet supported.

**Layout:** Card per panel; read-only styling (e.g. muted background, no input borders).

**Prompt-ready**
```text
Epic B, panels B1–B4: Source History, Community History, Event Registration & Attendance, Email Communication History. Read-only panels; visually distinct from editable fields. Card per panel. shadcn + Tailwind. Desktop primary, tablet secondary.
```

---

### B5–B6 — View Engagement Activity (Website & Bookstore)

**Screen/flow:** Contact/Lead Detail (Epic B)

**User story**  
As a Sales Representative, I want to see CC website activity and bookstore purchase activity tied to a contact or lead, so that I understand how they’ve interacted with CC.

**Epic/feature:** B5 (CC Website Activity / HubSpot), B6 (Bookstore Purchase Activity)

**Acceptance criteria**
- [ ] B5: HubSpot-sourced web activity, keyed to record email; support pagination (potentially high volume).
- [ ] B6: Purchase history keyed to email; read-only.
- [ ] Both panels handle empty state gracefully (no data yet available).
- [ ] Read-only; clearly distinguished from editable sections.

**Layout:** Cards with list/table + pagination for B5; list or table for B6.

**Prompt-ready**
```text
Epic B, panels B5–B6: CC Website Activity (HubSpot, paginated) and Bookstore Purchase Activity. Read-only, keyed to contact email. Empty states required. shadcn + Tailwind.
```

---

### B7–B9 — Editable Contact Information & Pipeline Status

**Screen/flow:** Contact/Lead Detail (Epic B)

**User story**  
As a Sales Representative, I want to update key contact information (children’s ages, address) and always see pipeline status, so that records remain accurate and I know where the lead sits in the lifecycle.

**Epic/feature:** B7 (Children’s Ages), B8 (Address), B9 (Pipeline Status)

**Acceptance criteria**
- [ ] B7 (Children’s Ages) and B8 (Address): editable inputs; validate on save; show inline validation errors.
- [ ] B9 (Pipeline Status): persistent, visible without scrolling on desktop.
- [ ] Editable fields clearly distinguished from read-only panels.

**Layout:** Pipeline status near top or sticky; B7/B8 in a dedicated card/section with save and inline errors.

**Prompt-ready**
```text
Epic B, B7–B9: Editable Children’s Ages and Address (validate on save, inline errors). Pipeline status persistent and visible without scrolling on desktop. Clearly distinguish editable vs read-only. shadcn + Tailwind.
```

