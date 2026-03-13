# CRMLite Phase 2 — Tech specs (from SOW)

**Source:** CRMLite_Phase2_SOW.pdf (Classical Conversations / CC Connected)  
**Companion:** CRM_Lite_User_Stories.pdf

Use this as the single reference for technical constraints, platform, and epic/feature codes when writing user stories or implementation prompts.

---

## Platform & technical context (non-negotiable)

| Constraint | Detail |
|------------|--------|
| **Platform** | CC Connected — custom Node.js application (~11M LOC JavaScript). |
| **Authentication** | OAuth 2.0 SSO between CC Connected and CRMLite. Login flow is technically resolved; design covers **UX handoff only** (loading, error, re-auth). |
| **HubSpot** | CC website activity data is read-only, keyed to contact/lead email. Design **display patterns and pagination** only, not data pipelines. |
| **Bookstore** | Purchase history read-only, keyed to contact/lead email. Display-only. |
| **Contact transfer** | HubSpot → CRMLite pipeline must be **failsafe**. Design **error-state and confirmation UI** for this flow. |
| **Auto-assignment** | System auto-assigns contacts to the correct Sales Rep. Design **notification / confirmation UI**. |

---

## Design system

- **Stack:** shadcn/ui + Tailwind CSS (CC Connected custom design system).
- **Output:** Pixel-accurate visual design applying CC Connected design language; developer-ready spec (dimensions, colors, typography, spacing, states, API/data field annotations).
- **Devices:** Desktop primary, tablet secondary.

---

## Priority order

1. **Priority 1 — CRM Lite** (Epics A–E). Must complete and approve before P2.
2. **Priority 2 — Commission reporting** (Epics F–G). Starts after P1 approval.
3. **Priority 3 — Territory management** (Epic H). Deferred until P1+P2 approved; discovery only.

---

## Epic & feature reference (for prompts and user stories)

### Priority 1: CRM Lite

**Epic A — Sales Representative Dashboard**  
- **A1** — Assigned Contact/Lead Queue: list of contacts/leads assigned to logged-in Sales Rep, with pipeline status.  
- **A2** — Pipeline Stage View: visual stages (Contact → Lead → Qualified Lead → Referred to LCD) with counts/links; clicking a stage filters the queue.  
- **A3** — Navigation to Contact/Lead Detail: single-click to Epic B detail.  
- *Acceptance:* OAuth handoff, no secondary login; queue/pipeline scoped to assigned rep; stage indicators actionable; all items link to detail.

**Epic B — Contact/Lead Detail View**  
- **B1** — Source History (read-only).  
- **B2** — Community History (read-only).  
- **B3** — Event Registration & Attendance (read-only).  
- **B4** — Email Communication History (read-only).  
- **B5** — CC Website Activity / HubSpot (read-only; high-volume, pagination).  
- **B6** — Bookstore Purchase Activity (read-only).  
- **B7** — Children’s Ages (editable).  
- **B8** — Address (editable).  
- **B9** — Pipeline Status (persistent, visible without scrolling on desktop).  
- *Acceptance:* Read-only vs editable clearly distinguished; B5/B6 empty states; B7/B8 validate on save with inline errors; desktop + tablet.

**Epic C — Lead Lifecycle Workflow**  
- **C1** — Contact → Lead: short conversion form (not full contact edit).  
- **C2** — Lead → Qualified Lead: qualifying criteria + confirmation.  
- **C3** — Qualified Lead → LCD: referral flow with LCD selection + confirmation.  
- **C4** — Sales Rep view of LCD activity on referred lead (read-only).  
- **C5** — Qualified LCD candidate → Support Leader (separate workflow; only from LCD candidate record).  
- *Acceptance:* Each transition is a discrete, confirmable action; C1 short form; C3 includes LCD list + confirmation; C4 read-only; C5 only from LCD candidate.

**Epic D — Licensed Community Director (LCD)**  
- **D1** — LCD Assigned Lead Queue (leads referred to them).  
- **D2** — LCD Lead Detail (role-appropriate subset of Epic B).  
- **D3** — LCD Activity Recording (visible to Sales Rep via C4).  
- *Note:* LCD interface approach (separate module vs role-switched view) is to be proposed and approved before design.  
- *Acceptance:* LCD sees only assigned leads; D3 activity visible to Sales Rep; approach approved before design.

**Epic E — System Integration UX**  
- **E1** — OAuth/SSO handoff: transition UX, loading/error/re-auth (no visible login under normal conditions).  
- **E2** — Auto-assignment notification: discoverable, non-intrusive.  
- **E3** — HubSpot contact transfer: failsafe error and recovery UI (specific messages + recovery action).  

---

### Priority 2: Commission reporting (“Pay Stub”)

**Epic F — Pay Stub — Sales Representatives**  
- **F1** — Pay period selector (current + historical).  
- **F2** — Commission detail breakdown (line items, amounts, rates, totals).  
- **F3** — Year-to-date summary.  
- **F4** — Print/export (e.g. PDF; US Letter).  

**Epic G — Pay Stub — Support Leaders**  
- **G1** — Pay period selector (confirm alignment with F1).  
- **G2** — Commission detail (confirm if structure differs from Sales Rep).  
- **G3** — YTD summary.  
- **G4** — Print/export.  

*Scope:* Sales Rep + Support Leader only; LCD compensation out of scope. Views read-only; no dispute workflow. Empty state required.

---

### Priority 3: Territory management (deferred)

**Epic H** — Discovery only after P1+P2 approval: discovery brief, territory visualization concepts, routing display concepts. No full design until separate SOW.

---

## Roles

- **Sales Representative** — Dashboard (A), Contact/Lead detail (B), lifecycle actions (C), Pay Stub (F).  
- **Licensed Community Director (LCD)** — Assigned lead queue (D1), lead detail (D2), activity logging (D3). Not in commission/Pay Stub scope.  
- **Support Leader** — Pay Stub (G); confirm with CC if commission structure/layout differs from Sales Rep.

---

When you reference an epic or feature in a prompt (e.g. “Implement Epic B, panels B1–B6”), use this doc as the source of truth for scope and acceptance criteria.
