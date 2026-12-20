# Project memory

## Product intent & audience

- **NoClue** ("Find. Fix. Save.") — profit-leak audit platform MVP for Indian cafés and restaurants, built as a pitch-demo clickable front end.
- Flow: owner uploads Zomato/Swiggy payout statements, POS reports, supplier invoices → AI first pass flags leaks → CA reviewer verifies each finding → owner sees verified report with recovery steps.
- Demo-only: synthetic data, no backend; state persists in the browser (localStorage). No real auth — role selection only (Owner vs Reviewer); owners scoped to their own café.

## Brand personality & voice

- Reassuring, plain-spoken, trustworthy; trust is a core theme (explicit "never asks for bank logins or passwords" messaging).
- Money framed concretely in rupees ("profit leaks", "recoverable" totals).

## Visual design & UX direction

- Calm, simple aesthetic; large buttons, plain words, mobile-friendly.
- Status colour system: green = verified/recovered, amber = needs human review/under review, red = rejected/leak.
- Evidence-driven layouts: reviewer workspace shows finding beside its highlighted source document lines.
- Status badges on every finding: AI flagged → Under human review → Verified/Rejected → Recovered.
- Drag-and-drop upload zone with explicit consent step before first upload.
- lucide-react icons for logos/UI; Tailwind for styling.

## Decisions, constraints & rationale

- Demo café: fictional 3-outlet chain "Cuppa Culture" with 6 planted leaks: double-deducted refund (Rs 350), wrong commission 30% vs 20% (Rs 135), two cancelled orders still charged (Rs 610 + Rs 545), duplicate supplier bill (Rs 2,080), milk price jump 36.5% (Rs 760, low confidence → "needs human review", confidence threshold <60%).
- Each AI finding carries: description, why it's a leak, rupee amount, exact source line refs, rule used, confidence score; verified findings also include order references and a prepared dispute message.
- Reviewer actions: Approve, Edit amount, Reject, Ask client, notes; "Mark recovered" gated behind approval.
- Owner sees recovery steps and "Verified by a CA reviewer" only after reviewer approval; steps locked before that.
- Owner dashboard tracks a "Verified recoverable" total.
- Pure client-side; no new packages beyond template defaults.
- **Added features (integrated without changing existing behavior):**
  - Owner dashboard widgets: total verified leak (Rs), findings count by status, bar chart of leaks by type (rejected excluded, largest first), "Demo example" before/after card (Rs 4,480 lost → found).
  - Recovery guide per verified finding: tickable steps, prepared order list, 14-day deadline reminder, copy-to-clipboard dispute message, "Share on WhatsApp" (pre-filled message).
  - Savings tracker: expected vs confirmed recovery; fee model = Rs 999 audit fee + 15% of confirmed recovery, with net saving after fees.
  - Privacy & Security page: role-based access, encryption, no bank logins, masked phone/bank digits shown to reviewers, data stored in India, working "Delete my data" (wipes browser data with confirm), live audit log, wording "built with India's DPDP Act requirements in mind" — no certification claims.
  - Session timeout: 15-min idle, "Still there?" popup with countdown in final minute, "I'm still here" extends session; sign-outs recorded in audit log. Timeout duration adjustable on request.
  - "Talk to our reviewer" button in header (owners); dismissible 3-step first-time guide: Upload → We check → You recover.

## Open questions & assumptions

- Password-less login is demo scaffolding; real auth TBD if productized.
- Backend, file parsing of real statements, and persistence beyond browser storage not addressed.
- Confidence threshold (<60% → human review) is a hardcoded demo rule, not a tuned model.
- Fee model (Rs 999 + 15%) is a demo placeholder; actual pricing TBD.
- WhatsApp share relies on user's device having WhatsApp; no backend dispatch.
- Session timeout length may need shortening for live demos.