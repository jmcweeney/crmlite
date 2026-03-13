# User stories → pixel-perfect UI (shadcn + Tailwind)

Use this guide so prompts and user stories produce consistent, shadcn/Tailwind-based UI.

**Tech specs:** All CRMLite screens and flows follow [TECH-SPECS.md](./TECH-SPECS.md) (platform, constraints, Epic/feature codes A1–G4). Reference that doc when specifying which epic or feature a prompt is for.

---

## What to give me (inputs I need)

Share these when you want a specific screen or flow:

| Input | Required? | What to provide |
|-------|-----------|------------------|
| **User story** | Yes | Who, what, why (and acceptance criteria if you have them). Use the template below. |
| **Screen/flow name** | Yes | e.g. "Contact list", "Deal detail", "Settings – notifications". |
| **Layout / role** | Helpful | e.g. "Dashboard with sidebar", "Full-width table", "Centered form in a card". |
| **Data / fields** | Helpful | Field names, types, and whether they’re required (so labels and validation match). |
| **Reference** | Optional | Screenshot, Figma link, or "like [product] but …" so I can match density and hierarchy. |
| **Theme** | Optional | Light only, dark only, or both. Default: I’ll assume both if your app already supports it. |
| **Breakpoints** | Optional | e.g. "Mobile-first, critical on 375 and 768". Default: Tailwind defaults (sm/md/lg). |
| **Epic / feature** | For CRMLite | Epic + feature code from [TECH-SPECS.md](./TECH-SPECS.md) (e.g. Epic B, B1–B9; Epic A, A1–A3) so scope matches SOW. |

I'll use the **shadcn + Tailwind** rule (in `.cursor/rules/`) so all output uses semantic tokens, shadcn components, and the same spacing/typography.

---

## User story template (copy and fill)

Use this in your prompt so we stay aligned on scope and UX:

```text
**Screen/flow:** [e.g. Contact list]

**Epic / feature (CRMLite):** [e.g. Epic A (A1–A3) or Epic B (B1–B9)] — optional; use codes from TECH-SPECS.md

**User story:**  
As a [role], I want to [action] so that [outcome].

**Acceptance criteria (optional):**
- [ ] [e.g. Table shows name, email, company; sortable by name]
- [ ] [e.g. Primary action: "Add contact" top-right]
- [ ] [e.g. Empty state: message + CTA]

**Layout:** [e.g. Main content with app sidebar; table in a card]

**Data / fields:**  
- [Field name] ([type], required/optional)
- …

**Reference (optional):** [Screenshot / "like Linear’s project list" / etc.]
```

You can paste this into the chat and fill the brackets; I’ll treat it as the spec for the UI.

---

## Example prompt (CRMLite — Epic B)

```text
Screen: Contact/Lead Detail (Epic B)

User story: As a Sales Rep, I want to see all contact/lead info and pipeline status so I can work the lead and move it through the lifecycle.

Epic/feature: B1–B9. Criteria from TECH-SPECS: read-only panels B1–B6 (source, community, events, email, HubSpot activity, bookstore), editable B7 (children's ages), B8 (address), B9 (pipeline status visible without scrolling). Empty states for B5/B6; validate B7/B8 on save with inline errors. Desktop primary, tablet secondary.

Layout: Card per panel; pipeline status persistent near top. Use shadcn + Tailwind per our UI rule.
```

---

## How I’ll respond

- I’ll propose or implement the screen/flow using **only shadcn components and Tailwind**.
- I’ll use **semantic tokens** (e.g. `background`, `muted-foreground`, `primary`) and the **spacing scale** so it stays consistent and themeable.
- If something is ambiguous (e.g. “dashboard”), I’ll ask for one or two concrete acceptance criteria or a reference.
- If you share a reference (screenshot or “like X”), I’ll match hierarchy and density while staying within shadcn/Tailwind.

---

## Quick checklist before you send a prompt

- [ ] Screen/flow name is clear.
- [ ] For CRMLite: Epic/feature code from [TECH-SPECS.md](./TECH-SPECS.md) if applicable (e.g. Epic B, B1–B9).
- [ ] User story (and optional criteria) is in the message.
- [ ] Layout or role (sidebar, table, form, etc.) is mentioned.
- [ ] Key fields or data are listed (so labels and types are correct).
- [ ] (Optional) Reference or theme preference included.

Once you provide that, you can use prompts and user stories as the main way to drive pixel-perfect, consistent UI with shadcn + Tailwind.
