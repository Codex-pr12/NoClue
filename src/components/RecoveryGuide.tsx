import { useState } from 'react';
import type { Finding } from '../types';
import { useApp } from '../store';
import { Button, rupees } from './ui';
import {
  CalendarClock,
  Check,
  ClipboardCopy,
  ListOrdered,
  MessageCircle,
  Receipt,
  ShieldCheck,
} from 'lucide-react';

function deadlineFor(loadedAt: number | undefined): string {
  const base = loadedAt ?? Date.now();
  const d = new Date(base + 14 * 24 * 60 * 60 * 1000);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function RecoveryGuide({ f }: { f: Finding }) {
  const { state } = useApp();
  const [copied, setCopied] = useState(false);
  const [done, setDone] = useState<number[]>([]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(f.disputeMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const whatsapp = () => {
    const url = 'https://wa.me/?text=' + encodeURIComponent(f.disputeMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="rounded-xl border border-green-300 bg-green-50 p-5">
      <p className="flex items-center gap-2 font-semibold text-green-900">
        <ShieldCheck className="h-5 w-5" /> Verified by a CA reviewer{f.verifiedBy ? ` — ${f.verifiedBy}` : ''}
      </p>

      <div className="mt-4">
        <p className="flex items-center gap-2 text-sm font-semibold text-green-900">
          <ListOrdered className="h-4 w-4" /> Step-by-step recovery
        </p>
        <ol className="mt-2 space-y-2">
          {f.recoverySteps.map((s, i) => {
            const isDone = done.includes(i);
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setDone((d) => (isDone ? d.filter((x) => x !== i) : [...d, i]))}
                  className={`w-full text-left flex items-start gap-3 rounded-xl border px-3 py-2.5 transition-colors ${
                    isDone
                      ? 'border-green-400 bg-green-100 text-green-900'
                      : 'border-green-200 bg-white hover:border-green-400 text-stone-800'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                      isDone ? 'border-green-600 bg-green-600 text-white' : 'border-stone-400 text-stone-500'
                    }`}
                  >
                    {isDone ? <Check className="h-3 w-3" /> : i + 1}
                  </span>
                  <span className={isDone ? 'line-through opacity-70' : ''}>{s}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-4 rounded-xl border border-green-200 bg-white p-4">
        <p className="flex items-center gap-2 text-sm font-semibold text-stone-900">
          <Receipt className="h-4 w-4" /> Prepared order list
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {f.orderRefs.map((o) => (
            <span key={o} className="rounded-full border border-stone-300 bg-stone-50 px-3 py-1 text-sm font-medium text-stone-800">
              {o}
            </span>
          ))}
          <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-sm font-bold text-red-700">
            {rupees(f.amount)}
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4">
        <CalendarClock className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
        <p className="text-amber-900">
          <strong>Deadline reminder:</strong> raise this dispute before{' '}
          {deadlineFor(state.loadedAt)}. Most partners reply within 7–14 days; escalate if you
          hear nothing.
        </p>
      </div>

      <div className="mt-3 rounded-xl border border-green-200 bg-white p-4">
        <p className="text-sm font-semibold text-stone-900">Copyable dispute message</p>
        <p className="mt-2 rounded-lg bg-stone-100 border border-stone-200 p-3 text-sm text-stone-800 leading-relaxed">
          {f.disputeMessage}
        </p>
        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <Button variant="secondary" onClick={copy} className="flex-1">
            {copied ? <Check className="h-4 w-4 text-green-700" /> : <ClipboardCopy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy message'}
          </Button>
          <Button onClick={whatsapp} className="flex-1">
            <MessageCircle className="h-4 w-4" /> Share on WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
}
