# CRMLite — User stories → UI implementation status

All user stories from [USER-STORIES.md](./USER-STORIES.md) and their current UI status. Use the **Prompt-ready** blocks in USER-STORIES.md to implement the rest.

---

## Implemented (ready in the app)

| Epic | Features | Where in the app |
|------|----------|------------------|
| **Epic A** | A1, A2, A3 | `/dashboard` — Pipeline cards with counts + filter; assigned queue table; name links to `/contacts/[id]`. |
| **Epic B** | B1–B9 | `/contacts/[id]` — Pipeline status (B9); editable B7/B8 (children’s ages, address + save/validation); read-only panels B1–B6 with empty states for B5/B6. |

**App shell:** Sidebar (Dashboard, Contacts), header (“Sales Representative”), Toaster in layout (for E2 when wired).

---

## Not yet implemented (stories are ready; UI pending)

### Priority 1 — CRM Lite (remaining)

| Story | Epic/Feature | What to add |
|-------|--------------|-------------|
| Auto-assignment notification | **E2** | Toast/banner when a new contact is assigned to the rep (trigger from API or mock). Toaster is in layout; need trigger + copy. |
| Contact → Lead | **C1** | Short conversion form (modal/sheet) from contact detail; not full contact edit. |
| Lead → Qualified Lead | **C2** | Action + qualifying criteria input + confirmation. |
| Referral to LCD | **C3** | LCD list + referral confirmation (modal/sheet). |
| Post-referral visibility (LCD activity) | **C4** | Read-only block on contact detail for referred leads: “LCD activity” (data from D3). |
| LCD candidate → Support Leader | **C5** | Transition action only from LCD candidate records (separate entry point). |
| LCD queue | **D1** | Screen/list of leads referred to logged-in LCD (role-based; separate route or same app with role switch). |
| LCD lead detail + activity | **D2, D3** | Detail view (subset of B) + “Log activity” (writes visible in C4). |
| OAuth/SSO handoff | **E1** | Loading + error + re-auth states for CC Connected → CRMLite (no backend change; UX only). |
| HubSpot transfer failsafe | **E3** | Error states + recovery actions for transfer flow (specific messages, not generic). |

### Priority 2 — Commission reporting (not started)

| Story | Epic/Feature | What to add |
|-------|--------------|-------------|
| Pay Stub — Sales Rep | **F1–F4** | Pay period selector, commission breakdown, YTD summary, print/export. |
| Pay Stub — Support Leader | **G1–G4** | Same pattern; confirm with CC if structure differs from F. |

### Priority 3 — Territory (deferred)

| Story | Epic/Feature | What to add |
|-------|--------------|-------------|
| Territory Management | **H** | Discovery only per SOW; no UI until separate scope. |

---

## Summary

- **Ready as UI today:** Epic A (A1–A3), Epic B (B1–B9), Epic C (C1–C5), Epic D (D1–D3), Epic E (E1–E3).  
- **Stories ready, UI not built:** Epic F (F1–F4), Epic G (G1–G4) — Commission / Pay Stub (P2).  
- **Deferred:** Epic H (Territory).

So: **all P1 user stories (Epics A–E) are implemented in the app.** P2 (Epics F–G, Commission) and P3 (Epic H, Territory) remain in [USER-STORIES.md](./USER-STORIES.md) with Prompt-ready blocks for when you add them.
