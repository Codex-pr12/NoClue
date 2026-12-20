import type { AuditEntry, DemoState, Finding } from './types';

const ZOMATO_JAN: { ref: string; text: string }[] = [
  { ref: 'Z-101', text: 'Jan 02 | Order 8841 | Net payout Rs 1,240.00 | Commission Rs 273.00' },
  { ref: 'Z-102', text: 'Jan 03 | Order 8854 | Net payout Rs 980.00 | Commission Rs 216.00' },
  { ref: 'Z-103', text: 'Jan 05 | Order 8872 | Refund issued Rs 350.00 | Deduction Rs 350.00' },
  { ref: 'Z-104', text: 'Jan 05 | Order 8872 | Refund recovery | Deduction Rs 350.00' },
  { ref: 'Z-105', text: 'Jan 07 | Order 8890 | Net payout Rs 1,510.00 | Commission Rs 405.00 (30.0%)' },
  { ref: 'Z-106', text: 'Jan 09 | Order 8901 | Net payout Rs 2,240.00 | Commission Rs 448.00 (20.0%)' },
  { ref: 'Z-107', text: 'Jan 12 | Order 8933 | Order cancelled | Deduction Rs 610.00' },
  { ref: 'Z-108', text: 'Jan 12 | Order 8933 | Net payout Rs 0.00 | Commission Rs 0.00' },
  { ref: 'Z-109', text: 'Jan 14 | Order 8950 | Net payout Rs 1,180.00 | Commission Rs 236.00 (20.0%)' },
  { ref: 'Z-110', text: 'Jan 18 | Order 8990 | Order cancelled | Deduction Rs 545.00' },
  { ref: 'Z-111', text: 'Jan 21 | Order 9021 | Net payout Rs 1,640.00 | Commission Rs 328.00 (20.0%)' },
];

const POS_JAN: { ref: string; text: string }[] = [
  { ref: 'P-201', text: 'Jan 05 | Order 8872 | dine-in null | billed Rs 1,430 | status: REFUNDED (partial Rs 350)' },
  { ref: 'P-202', text: 'Jan 12 | Order 8933 | billed Rs 2,740 | status: CANCELLED before prep' },
  { ref: 'P-203', text: 'Jan 18 | Order 8990 | billed Rs 2,180 | status: CANCELLED before prep' },
  { ref: 'P-204', text: 'Jan 07 | Order 8890 | billed Rs 1,350 | Aggregator plan: TAKEAWAY (contract 20%)' },
  { ref: 'P-205', text: 'Jan 09 | Order 8901 | billed Rs 2,240 | Aggregator plan: DINE-IN (contract 20%)' },
  { ref: 'P-206', text: 'Jan 21 | Order 9021 | billed Rs 8,200 | month-to-date sales Rs 3,42,000' },
];

const SWIGGY_JAN: { ref: string; text: string }[] = [
  { ref: 'S-301', text: 'Jan 03 | Order SW-2210 | Net payout Rs 1,100.00 | Commission Rs 220.00 (20.0%)' },
  { ref: 'S-302', text: 'Jan 08 | Order SW-2255 | Net payout Rs 1,340.00 | Commission Rs 268.00 (20.0%)' },
  { ref: 'S-303', text: 'Jan 15 | Order SW-2310 | Net payout Rs 990.00 | Commission Rs 198.00 (20.0%)' },
];

const INVOICES: { ref: string; text: string }[] = [
  { ref: 'I-401', text: 'Inv BLR-1187 | Ganesh Dairy | 40L toned milk @ Rs 52/L | Total Rs 2,080 | 02 Jan' },
  { ref: 'I-402', text: 'Inv BLR-1204 | Ganesh Dairy | 40L toned milk @ Rs 52/L | Total Rs 2,080 | 09 Jan' },
  { ref: 'I-403', text: 'Inv BLR-1204 | Ganesh Dairy | 40L toned milk @ Rs 52/L | Total Rs 2,080 | 09 Jan (DUPLICATE SUBMISSION)' },
  { ref: 'I-404', text: 'Inv BLR-1221 | Ganesh Dairy | 40L toned milk @ Rs 71/L | Total Rs 2,840 | 16 Jan (+36.5% vs Rs 52/L)' },
  { ref: 'I-405', text: 'Inv BLR-1190 | Sri Ganesh Traders | coffee beans 25kg @ Rs 940/kg | Total Rs 23,500 | 04 Jan' },
];

const DOCS = [
  {
    id: 'doc-zomato',
    name: 'Zomato payout statement — January',
    fileName: 'Zomato_Payout_Jan_Indiranagar.csv',
    lines: ZOMATO_JAN,
  },
  {
    id: 'doc-pos',
    name: 'POS report — January (Indiranagar)',
    fileName: 'POS_Report_Jan_Indiranagar.pdf',
    lines: POS_JAN,
  },
  {
    id: 'doc-swiggy',
    name: 'Swiggy payout statement — January',
    fileName: 'Swiggy_Payout_Jan_Indiranagar.csv',
    lines: SWIGGY_JAN,
  },
  {
    id: 'doc-invoices',
    name: 'Supplier invoices — January',
    fileName: 'Supplier_Invoices_Jan.pdf',
    lines: INVOICES,
  },
];

const FINDINGS: Finding[] = [
  {
    id: 'F-1',
    outlet: 'Indiranagar',
    title: 'Refund deducted twice',
    what: 'Order 8872 had a Rs 350 refund. The payout statement deducts it twice.',
    why: 'A customer refund should be deducted once. Zomato line Z-103 deducts Rs 350, and Z-104 deducts the same refund again on the same day for the same order. The POS report shows only one refund of Rs 350.',
    amount: 350,
    sourceDocId: 'doc-zomato',
    sourceLineRefs: ['Z-103', 'Z-104'],
    orderRefs: ['Order 8872', 'Payout Jan (Zomato)'],
    disputeMessage:
      'Subject: Double refund deduction on Order 8872. Dear Partner Support, payout line Z-103 and line Z-104 both deduct Rs 350 for the same refund on Order 8872 (5 Jan). The POS report shows a single refund of Rs 350. Please credit Rs 350 to the next payout. Reference: Indiranagar outlet, January statement. Thank you.',
    rule: 'Duplicate deduction check: same order + same refund amount deducted more than once in one payout cycle.',
    confidence: 0.96,
    status: 'ai_flagged',
    reviewerNotes: [],
    recoverySteps: [
      'Raise a ticket on the Zomato partner portal quoting order 8872 and lines Z-103 and Z-104.',
      'Attach the POS refund report showing a single Rs 350 refund.',
      'Ask for adjustment in the next payout cycle; escalate if not credited within 14 days.',
    ],
  },
  {
    id: 'F-2',
    outlet: 'Indiranagar',
    title: 'Wrong commission rate charged',
    what: 'Order 8890 was charged 30% commission instead of the agreed 20%.',
    why: 'The POS report (P-204) shows order 8890 was a TAKEAWAY plan order, contracted at 20%. The Zomato statement (Z-105) deducted Rs 405 on Rs 1,350, which is 30%. Overcharging of Rs 135 on this order.',
    amount: 135,
    sourceDocId: 'doc-zomato',
    sourceLineRefs: ['Z-105', 'P-204'],
    orderRefs: ['Order 8890', 'Payout Jan (Zomato)'],
    disputeMessage:
      'Subject: Wrong commission rate on Order 8890. Dear Partner Support, payout line Z-105 deducts Rs 405 (30%) on a takeaway order of Rs 1,350 contracted at 20%. The correct deduction is Rs 270. Please credit Rs 135 and re-check other takeaway orders in this cycle. Thank you.',
    rule: 'Commission rate check: deducted commission must match the contracted rate for the order plan.',
    confidence: 0.72,
    status: 'ai_flagged',
    reviewerNotes: [],
    recoverySteps: [
      'Verify the takeaway plan rate in your current Zomato contract.',
      'If 20% applies, claim Rs 135 plus check other orders in the same plan for the same overcharge.',
    ],
  },
  {
    id: 'F-3',
    outlet: 'Indiranagar',
    title: 'Cancelled order still charged',
    what: 'Order 8933 was cancelled before prep, but Rs 610 was still deducted.',
    why: 'The POS report (P-202) shows the order was cancelled before cooking started. No food left the kitchen, so no deduction should apply. The payout statement (Z-107) deducted Rs 610 anyway.',
    amount: 610,
    sourceDocId: 'doc-pos',
    sourceLineRefs: ['Z-107', 'P-202'],
    rule: 'Cancelled order check: orders cancelled before prep must have zero net deduction.',
    confidence: 0.88,
    orderRefs: ['Order 8933', 'Payout Jan (Zomato)'],
    disputeMessage:
      'Subject: Deduction on cancelled order 8933. Dear Partner Support, payout line Z-107 deducts Rs 610 for Order 8933, which was cancelled before prep (POS report P-202). No food was prepared. Please credit Rs 610 to the next payout. Thank you.',
    status: 'ai_flagged',
    reviewerNotes: [],
    recoverySteps: [
      'Download the cancellation timestamp from the POS and the Zomato order page.',
      'Raise a "cancelled before prep" dispute for order 8933 for Rs 610.',
    ],
  },
  {
    id: 'F-4',
    outlet: 'Indiranagar',
    title: 'Second cancelled order still charged',
    what: 'Order 8990 was cancelled before prep, but Rs 545 was still deducted.',
    why: 'The POS report (P-203) shows the order was cancelled before cooking started. The payout statement (Z-110) deducted Rs 545 for it on Jan 18.',
    amount: 545,
    sourceDocId: 'doc-pos',
    sourceLineRefs: ['Z-110', 'P-203'],
    rule: 'Cancelled order check: orders cancelled before prep must have zero net deduction.',
    confidence: 0.81,
    orderRefs: ['Order 8990', 'Payout Jan (Zomato)'],
    disputeMessage:
      'Subject: Deduction on cancelled order 8990. Dear Partner Support, payout line Z-110 deducts Rs 545 for Order 8990, which was cancelled before prep (POS report P-203). No food was prepared. Please credit Rs 545 to the next payout. Thank you.',
    status: 'ai_flagged',
    reviewerNotes: [],
    recoverySteps: [
      'Raise a "cancelled before prep" dispute for order 8990 for Rs 545.',
      'Bundle it with the order 8933 dispute so Zomato answers both together.',
    ],
  },
  {
    id: 'F-5',
    outlet: 'Indiranagar',
    title: 'Duplicate supplier bill',
    what: 'Invoice BLR-1204 from Ganesh Dairy (Rs 2,080) appears twice.',
    why: 'Lines I-402 and I-403 carry the same invoice number, same date and same amount, and the second is marked as a duplicate submission. Paying both would overpay Rs 2,080.',
    amount: 2080,
    sourceDocId: 'doc-invoices',
    sourceLineRefs: ['I-402', 'I-403'],
    orderRefs: ['Inv BLR-1204', 'Ganesh Dairy'],
    disputeMessage:
      'Subject: Duplicate invoice BLR-1204. Dear Ganesh Dairy, invoice BLR-1204 (Rs 2,080, 9 Jan) appears twice in the documents shared (lines I-402 and I-403). We will pay this invoice once. Please issue a credit note for the duplicate copy. Thank you.',
    rule: 'Duplicate invoice check: same supplier + same invoice number + same amount within the period.',
    confidence: 0.94,
    status: 'ai_flagged',
    reviewerNotes: [],
    recoverySteps: [
      'Check your payment log before paying Ganesh Dairy invoices for January.',
      'Pay BLR-1204 once; ask the supplier for a credit note for the duplicate copy.',
    ],
  },
  {
    id: 'F-6',
    outlet: 'Indiranagar',
    title: 'Milk price jumped 36.5% in one week',
    what: 'Ganesh Dairy raised toned milk from Rs 52/L to Rs 71/L between Jan 9 and Jan 16.',
    why: 'Invoice BLR-1221 (I-404) is Rs 19/L above the last two invoices (I-401, I-402) with no delivery note explaining the change. At 40L per delivery that is Rs 760 extra per week, about Rs 39,520 a year if it sticks.',
    amount: 760,
    sourceDocId: 'doc-invoices',
    sourceLineRefs: ['I-401', 'I-404'],
    orderRefs: ['Inv BLR-1221', 'Ganesh Dairy'],
    disputeMessage:
      'Subject: Milk rate increase from Rs 52/L to Rs 71/L. Dear Ganesh Dairy, invoice BLR-1221 (16 Jan) bills toned milk at Rs 71/L against Rs 52/L on invoices BLR-1187 and BLR-1204, a 36.5% increase within one week, with no delivery note explaining the change. Please share the written basis for the new rate before the next billing cycle. Thank you.',
    rule: 'Supplier price check: unit price change above 15% between consecutive invoices is flagged.',
    confidence: 0.44,
    status: 'ai_flagged',
    reviewerNotes: [],
    recoverySteps: [
      'Ask Ganesh Dairy for a written reason for the new rate.',
      'Compare with other dairy suppliers; renegotiate or switch if the increase is not justified.',
    ],
  },
];

const AUDIT_LOG: AuditEntry[] = [
  { at: '2026-01-02T09:14:00', actor: 'Priya (Owner)', action: 'Loaded demo café data' },
  { at: '2026-01-02T09:15:00', actor: 'AI first pass', action: 'Scanned 4 documents, flagged 6 findings' },
  { at: '2026-01-03T11:02:00', actor: 'Arvind (CA Reviewer)', action: 'Opened finding F-1' },
];

export function initialDemoState(): DemoState {
  return {
    loaded: true,
    consented: true,
    loadedAt: Date.now(),
    docs: DOCS,
    findings: FINDINGS.map((f) => ({ ...f, reviewerNotes: [] })),
    auditLog: AUDIT_LOG,
  };
}

export function emptyState(): DemoState {
  return { loaded: false, consented: false, docs: [], findings: [], auditLog: [] };
}
