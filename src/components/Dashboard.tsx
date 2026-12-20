import { useMemo } from 'react';
import type { Finding } from '../types';

export function LeakTypeChart({ findings }: { findings: Finding[] }) {
  const rows = useMemo(() => {
    const byType = new Map<string, number>();
    for (const f of findings) {
      if (f.status === 'rejected') continue;
      byType.set(f.title, (byType.get(f.title) ?? 0) + f.amount);
    }
    return Array.from(byType.entries()).sort((a, b) => b[1] - a[1]);
  }, [findings]);

  const max = Math.max(...rows.map((r) => r[1]), 1);

  if (rows.length === 0) {
    return <p className="text-stone-500 text-sm">Nothing to chart yet.</p>;
  }

  return (
    <div className="space-y-3">
      {rows.map(([label, amount]) => (
        <div key={label}>
          <div className="flex items-center justify-between text-sm">
            <span className="text-stone-700 font-medium truncate pr-2">{label}</span>
            <span className="font-bold text-red-700 shrink-0">Rs {amount.toLocaleString('en-IN')}</span>
          </div>
          <div className="mt-1 h-3 rounded-full bg-stone-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-red-500 transition-all duration-500"
              style={{ width: `${Math.round((amount / max) * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function StatusCounts({ findings }: { findings: Finding[] }) {
  const counts = useMemo(() => {
    const c: Record<string, number> = {
      'AI flagged': 0,
      'Under human review': 0,
      Verified: 0,
      Rejected: 0,
      Recovered: 0,
    };
    for (const f of findings) {
      if (f.status === 'ai_flagged') c['AI flagged']++;
      else if (f.status === 'under_review') c['Under human review']++;
      else if (f.status === 'verified') c['Verified']++;
      else if (f.status === 'rejected') c['Rejected']++;
      else if (f.status === 'recovered') c['Recovered']++;
    }
    return c;
  }, [findings]);

  const colors: Record<string, string> = {
    'AI flagged': 'text-amber-700 border-amber-300 bg-amber-50',
    'Under human review': 'text-blue-800 border-blue-300 bg-blue-50',
    Verified: 'text-green-800 border-green-300 bg-green-50',
    Rejected: 'text-stone-600 border-stone-300 bg-stone-50',
    Recovered: 'text-white border-green-700 bg-green-700',
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      {Object.entries(counts).map(([label, n]) => (
        <div key={label} className={`rounded-xl border p-3 text-center ${colors[label]}`}>
          <p className="text-2xl font-bold">{n}</p>
          <p className="text-xs font-medium mt-0.5 leading-tight">{label}</p>
        </div>
      ))}
    </div>
  );
}

export function BeforeAfterDemo() {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
      <div className="px-5 py-3 border-b border-stone-200 bg-stone-50">
        <p className="font-bold text-stone-900">Demo example — one month, before and after</p>
        <p className="text-xs text-stone-500 mt-0.5">Sample numbers from the fictional café data</p>
      </div>
      <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
        <div className="p-5 bg-stone-50">
          <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">Before NoClue</p>
          <p className="mt-2 text-stone-700 leading-relaxed">
            January payout statement shows a net figure. It looks normal. Six billing mistakes
            quietly eat <strong className="text-red-700">Rs 4,480</strong> — and nobody notices.
          </p>
          <p className="mt-3 text-3xl font-bold text-red-700">- Rs 4,480</p>
          <p className="text-xs text-stone-500">lost, invisible</p>
        </div>
        <div className="p-5 bg-green-50">
          <p className="text-sm font-semibold uppercase tracking-wide text-green-800">After NoClue</p>
          <p className="mt-2 text-stone-700 leading-relaxed">
            Every leak is named, priced and verified by a CA. Disputes go out with one tap.
            Money starts coming back.
          </p>
          <p className="mt-3 text-3xl font-bold text-green-800">+ Rs 4,480</p>
          <p className="text-xs text-green-700">found, recoverable</p>
        </div>
      </div>
    </div>
  );
}
