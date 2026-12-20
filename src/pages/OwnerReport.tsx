import { useMemo, useState } from 'react';
import { useApp } from '../store';
import type { Finding, FindingStatus, View } from '../types';
import { Button, ConfidenceTag, StatusBadge, StatusIcon, rupees } from '../components/ui';
import { BeforeAfterDemo, LeakTypeChart, StatusCounts } from '../components/Dashboard';
import RecoveryGuide from '../components/RecoveryGuide';
import SavingsTracker from '../components/SavingsTracker';
import { BarChart3, ChevronDown, FileText, Lock, Plus, Search, UploadCloud } from 'lucide-react';

function outletOptions(findings: Finding[]): string[] {
  return Array.from(new Set(findings.map((f) => f.outlet)));
}

function FindingCard({ f }: { f: Finding }) {
  const [open, setOpen] = useState(false);
  const { state } = useApp();
  const verifiedOrBeyond = f.status === 'verified' || f.status === 'recovered';
  const doc = state.docs.find((d) => d.id === f.sourceDocId);
  const lineText = (ref: string) =>
    doc?.lines.find((l) => l.ref === ref)?.text ?? `Source line ${ref}`;

  return (
    <div className="rounded-2xl bg-white border border-stone-200 shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left p-5 flex items-start gap-4 hover:bg-stone-50 transition-colors"
      >
        <span className="mt-0.5">
          <StatusIcon status={f.status} />
        </span>
        <span className="flex-1 min-w-0">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-bold text-stone-900 text-lg">{f.title}</span>
            <span className="text-sm text-stone-500">{f.outlet}</span>
          </span>
          <span className="block mt-1 text-stone-600">{f.what}</span>
          <span className="mt-3 flex flex-wrap items-center gap-2">
            <StatusBadge status={f.status} />
          </span>
        </span>
        <span className="text-right shrink-0">
          <span className="block font-bold text-xl text-red-700">{rupees(f.amount)}</span>
          <span className="text-xs text-stone-500">at stake</span>
        </span>
        <ChevronDown
          className={`h-5 w-5 text-stone-400 shrink-0 mt-1 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="border-t border-stone-200 px-5 py-5 bg-stone-50/60">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-stone-900">Why this is a leak</p>
              <p className="mt-1 text-stone-700 leading-relaxed">{f.why}</p>
            </div>

            <div>
              <p className="text-sm font-semibold text-stone-900">Source lines</p>
              <div className="mt-2 space-y-2">
                {f.sourceLineRefs.map((ref) => (
                  <div key={ref} className="rounded-lg bg-stone-900 text-stone-100 px-4 py-2.5 font-mono text-xs sm:text-sm overflow-x-auto">
                    <span className="text-green-400 font-bold mr-2">[{ref}]</span>
                    {lineText(ref)}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1 text-sm text-stone-700">
                <FileText className="h-4 w-4" /> Rule: {f.rule}
              </span>
              <ConfidenceTag score={f.confidence} />
            </div>

            {verifiedOrBeyond ? (
              <RecoveryGuide f={f} />
            ) : (
              <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
                <p className="flex items-center gap-2 font-semibold">
                  <Lock className="h-5 w-5" /> Recovery steps unlock after a CA reviewer verifies this finding.
                </p>
                <p className="mt-1 text-sm">Current status: {StatusLabel(f.status)}.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StatusLabel(s: FindingStatus): string {
  return {
    ai_flagged: 'AI flagged — waiting for a human reviewer',
    under_review: 'A CA reviewer is checking it now',
    verified: 'Verified — see the recovery steps',
    rejected: 'A CA reviewer checked and rejected it',
    recovered: 'Recovered — money back in your pocket',
  }[s];
}

export default function OwnerReport({ navigate }: { navigate: (v: View) => void }) {
  const { state } = useApp();
  const [outlet, setOutlet] = useState('all');
  const [query, setQuery] = useState('');

  const outlets = outletOptions(state.findings);

  const visible = useMemo(
    () =>
      state.findings
        .filter((f) => outlet === 'all' || f.outlet === outlet)
        .filter(
          (f) =>
            query.trim() === '' ||
            (f.title + ' ' + f.what + ' ' + f.why).toLowerCase().includes(query.toLowerCase())
        )
        .sort((a, b) => b.amount - a.amount),
    [state.findings, outlet, query]
  );

  const verifiedTotal = state.findings
    .filter((f) => f.status === 'verified' || f.status === 'recovered')
    .reduce((sum, f) => sum + f.amount, 0);

  const atStake = state.findings
    .filter((f) => f.status !== 'rejected')
    .reduce((sum, f) => sum + f.amount, 0);

  if (!state.loaded) {
    return (
      <div className="min-h-screen bg-stone-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 text-center">
          <UploadCloud className="h-14 w-14 text-green-800 mx-auto" />
          <h1 className="mt-4 text-3xl font-bold text-stone-900">No documents yet</h1>
          <p className="mt-2 text-stone-600 text-lg">
            Upload your payout statement, POS report and supplier invoices to start a check.
          </p>
          <Button size="lg" className="mt-6" onClick={() => navigate('upload')}>
            <Plus className="h-5 w-5" /> Upload documents
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-stone-900">Your profit-leak report</h1>
            <p className="mt-1 text-stone-600">January check — Cuppa Culture (demo data)</p>
          </div>
          <Button onClick={() => navigate('upload')}>
            <Plus className="h-5 w-5" /> New upload
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border border-stone-200 p-5 shadow-sm">
            <p className="text-sm text-stone-500">Money at stake</p>
            <p className="text-3xl font-bold text-red-700 mt-1">{rupees(atStake)}</p>
          </div>
          <div className="rounded-2xl bg-white border border-stone-200 p-5 shadow-sm">
            <p className="text-sm text-stone-500">Total verified leak</p>
            <p className="text-3xl font-bold text-green-800 mt-1">{rupees(verifiedTotal)}</p>
            <p className="text-xs text-stone-500 mt-1">verified by a CA reviewer</p>
          </div>
        </div>

        <div className="mt-6">
          <StatusCounts findings={state.findings} />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl bg-white border border-stone-200 shadow-sm p-5">
            <p className="flex items-center gap-2 font-bold text-stone-900">
              <BarChart3 className="h-5 w-5 text-green-800" /> Leaks by type
            </p>
            <div className="mt-4">
              <LeakTypeChart findings={state.findings} />
            </div>
          </div>
          <SavingsTracker />
        </div>

        <div className="mt-6">
          <BeforeAfterDemo />
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search findings…"
              className="w-full rounded-xl border border-stone-300 bg-white pl-9 pr-4 py-2.5 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-green-700"
            />
          </div>
          <select
            value={outlet}
            onChange={(e) => setOutlet(e.target.value)}
            className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-stone-900 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-green-700"
          >
            <option value="all">All outlets</option>
            {outlets.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        <div className="mt-4 space-y-4">
          {visible.map((f) => (
            <FindingCard key={f.id} f={f} />
          ))}
          {visible.length === 0 && (
            <p className="text-center text-stone-500 py-10">No findings match your search.</p>
          )}
        </div>

        <p className="mt-8 text-center text-sm text-stone-500">
          Demo data only. Findings become "Verified by a CA reviewer" only after a human approves them.
        </p>
      </div>
    </div>
  );
}
