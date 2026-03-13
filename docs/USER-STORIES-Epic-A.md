# CRMLite User Stories — Epic A (Sales Representative Dashboard)

Stories for **Epic A — Sales Representative Dashboard**, aligned to [TECH-SPECS.md](./TECH-SPECS.md) with acceptance criteria and Prompt-ready blocks.

---

### A1 — Assigned Record Visibility

**Screen/flow:** Sales Rep Dashboard (Epic A)

**User story**  
As a Sales Representative,  
I want to see all contacts and leads assigned to me,  
so that I clearly understand my active workload and ownership.

**Epic/feature:** A1 (Assigned Contact/Lead Queue), A2 (Pipeline Stage View)

**Acceptance criteria**
- [ ] Dashboard loads within authenticated CC Connected session (OAuth handoff — no secondary login).
- [ ] Queue and pipeline reflect only records assigned to the logged-in Sales Rep.
- [ ] Pipeline stage view shows: Contact → Lead → Qualified Lead → Referred to LCD, with counts or record links per stage.
- [ ] Clicking a stage filters the queue (stage indicators are actionable).
- [ ] Desktop primary, tablet secondary.
- [ ] Queue can be sorted or filtered by lifecycle stage and/or recent activity.

**Layout:** Primary landing screen; queue list + pipeline stage view; task-oriented, not generic CRM home.

**Prompt-ready**
```text
Screen: Sales Rep Dashboard (Epic A). Implement A1 (Assigned Contact/Lead Queue) and A2 (Pipeline Stage View). As a Sales Rep I see only my assigned contacts/leads and a visual pipeline (Contact → Lead → Qualified Lead → Referred to LCD) with counts; clicking a stage filters the queue. OAuth handoff, no secondary login. Use shadcn + Tailwind per TECH-SPECS. Desktop primary, tablet secondary.
```

---

### A2 — Pipeline Stage Visibility

**Screen/flow:** Sales Rep Dashboard (Epic A)

**User story**  
As a Sales Representative,
I want to see where each contact or lead sits in the lifecycle,
so that I can prioritize and manage progression effectively.

**Epic/feature:** A2 (Pipeline Stage View), A3 (Navigation to Contact/Lead Detail)

**Acceptance criteria**
- [ ] Every list item (queue and pipeline) links directly to Epic B Contact/Lead Detail view.
- [ ] Single-click or tap to reach detail (no multi-step navigation).

**Prompt-ready**
```text
Epic A: Ensure every dashboard queue and pipeline item has single-click/tap navigation to Epic B Contact/Lead Detail. No extra steps. Use shadcn + Tailwind.
```

---
### A3 — Navigation to Contact/Lead Detail

As a Sales Representative,
I want to open the full contact or lead detail from any queue item with a single click or tap,
so that I can work records without extra steps.

**Epic/feature:** A3 (Navigation to Contact/Lead Detail). 

**Acceptance criteria**
- [ ] Every list item links directly to the Epic B Contact/Lead Detail view.
- [ ] Single-click or tap opens the full contact/lead detail from any queue item.

**Prompt-ready**
```text
Epic A: Implement A3 (Navigation to Contact/Lead Detail). Ensure every dashboard queue item links directly to the Epic B Contact/Lead Detail view with single-click or tap access. No extra steps. Use shadcn + Tailwind.
```

---
### A4 — Proximity-Based Community Search

As a Sales Representative,
I want to search for nearby Classical Conversations communities based on geographic proximity,
so that I can recommend the most convenient options for a family regardless of territory boundaries.

**Epic/feature:** A4 (Proximity-Based Community Search)

**Acceptance criteria**
- [ ] Sales Representative can search for Classical Conversations communities using geographic proximity (city, ZIP, or address).
- [ ] Results display nearby communities regardless of territory ownership.
- [ ] Results include key community details (name, location, and distance from search point).
- [ ] Results can be viewed in either list format or map format for spatial context.
- [ ] Selecting a community allows the Sales Rep to view additional community details or associate it with a contact/lead.
- [ ] Search results load quickly and handle empty states gracefully when no nearby communities are found.

**Prompt-ready**
```text
Epic A: Implement A4 (Proximity-Based Community Search). Allow Sales Representatives to search for Classical Conversations communities based on geographic proximity (city, ZIP, or address). Display nearby communities regardless of territory boundaries. Results should show key details (community name, location, distance) and support both list view and optional map view for spatial context. Selecting a result should allow the rep to view community details or associate it with a contact/lead. Use shadcn + Tailwind.
```

---

### E2 — Auto-Assignment Clarity

**Screen/flow:** Sales Rep Dashboard + System Integration (Epic A / Epic E)

**User story**  
As a Sales Representative,
I want to know when a new contact or lead is assigned to me,
so that ownership is clear and no record goes unnoticed.

**Epic/feature:** A2 (queue reflects assignment), E2 (Auto-Assignment Notification)

**Acceptance criteria**
- [ ] Auto-assignment is system behavior; UI shows assigned records in the rep’s queue (A2).
- [ ] When the system assigns a new contact to the rep, a notification or indicator surfaces (E2).
- [ ] Notification is discoverable but non-intrusive — does not interrupt active workflows.

**Layout:** Notification: toast, banner, or badge; not modal that blocks work.

**Prompt-ready**
```text
Epic E2: Design auto-assignment notification when a new contact is assigned to the logged-in Sales Rep. Non-intrusive, discoverable; no workflow interruption. Use shadcn + Tailwind. Option: toast or header badge + queue refresh.
```

