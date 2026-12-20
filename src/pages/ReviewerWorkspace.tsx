import { useMemo, useState } from 'react';
import { useApp } from '../store';
import type { Finding, FindingStatus, View } from '../types';
import { Button, StatusBadge, rupees } from '../components/ui';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  MessageSquare,
  Pencil,
  ShieldCheck,
  XCircle,
} from 'lucide-react';

function Workspace({ f, onDone }: { f: Finding; onDone: () => void }) {
  const { state, updateFinding, addNote } = useApp();
  const [amountDraft, setAmountDraft] = useState(String(f.amount));
  const [editing, setEditing] = useState(false);
  const [note, setNote] = useState('');
  const doc = state.docs.find((d) => d.id === f.sourceDocId);

  const set = (status: FindingStatus) => {
    updateFinding(f.id, { status, verifiedBy: status === 'verified' ? 'Arvind (CA Reviewer)' : f.verifiedBy });
  };

  const saveEditedAmount = () => {
    const n = parseInt(amountDraft.replace(/[^0-9]/g, ''), 10);
    if (!Number.isNaN(n) && n >= 0) {
      updateFinding(f.id, { amount: n, amountEditedByReviewer: n !== f.amount });
    }
    setEditing(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left: finding + actions */}
      <div className="space-y-4">
        <div className="rounded-2xl bg-white border border-stone-200 shadow-sm p-5">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                {f.outlet} · {f.id}
              </p>
              <h2 className="text-2xl font-bold text-stone-900 mt-1">{f.title}</h2>
            </div>
            <StatusBadge status={f.status} />
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-stone-100 border border-stone-200 px-4 py-3">
            <div>
              <p className="text-sm text-stone-500">Claimed leak</p>
              {editing ? (
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-2xl font-bold text-stone-900">Rs</span>
                  <input
                    value={amountDraft}
                    onChange={(e) => setAmountDraft(e.target.value)}
                    inputMode="numeric"
                    className="w-32 rounded-lg border border-stone-300 px-3 py-1.5 text-xl font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-green-700"
                  />
                </div>
              ) : (
                <p className={`text-3xl font-bold ${f.amountEditedByReviewer ? 'text-blue-700' : 'text-red-700'}`}>
                  {rupees(f.amount)}
                </p>
              )}
            </div>
            {editing ? (
              <div className="flex gap-2">
                <Button size="md" onClick={saveEditedAmount}>Save</Button>
                <Button size="md" variant="secondary" onClick={() => setEditing(false)}>Cancel</Button>
              </div>
            ) : (
              <Button variant="secondary" onClick={() => { setAmountDraft(String(f.amount)); setEditing(true); }}>
                <Pencil className="h-4 w-4" /> Edit amount
              </Button>
            )}
          </div>

          <div className="mt-4 space-y-3 text-stone-800">
            <div>
              <p className="text-sm font-semibold text-stone-900">What was found</p>
              <p className="mt-1 leading-relaxed">{f.what}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-stone-900">Why it is a leak</p>
              <p className="mt-1 leading-relaxed">{f.why}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-stone-900">Rule used</p>
              <p className="mt-1 leading-relaxed flex items-start gap-2">
                <FileText className="h-4 w-4 mt-1 shrink-0 text-stone-400" /> {f.rule}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-stone-900">AI confidence</p>
              <p className="mt-1 font-medium">{Math.round(f.confidence * 100)}%</p>
              <div className="mt-1 h-2 rounded-full bg-stone-200 overflow-hidden">
                <div
                  className={`h-full rounded-full ${f.confidence < 0.6 ? 'bg-amber-500' : 'bg-green-600'}`}
                  style={{ width: `${Math.round(f.confidence * 100)}%` }}
                />
              </div>
              {f.confidence < 0.6 && (
                <p className="mt-1 text-sm text-amber-800 font-medium">
                  Low confidence — needs human review. That's you.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="rounded-2xl bg-white border border-stone-200 shadow-sm p-5">
          <p className="font-bold text-stone-900">Your decision</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Button
              variant={f.status === 'verified' ? 'success' : 'secondary'}
              onClick={() => set('verified')}
            >
              <CheckCircle2 className="h-5 w-5" /> Approve
            </Button>
            <Button variant="secondary" onClick={() => set('rejected')}>
              <XCircle className="h-5 w-5" /> Reject
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                addNote(f.id, 'Arvind (CA Reviewer)', note.trim() || 'Need confirmation from the client.', true);
                set('under_review');
                setNote('');
              }}
            >
              <MessageSquare className="h-5 w-5" /> Ask client
            </Button>
            <Button
              variant={f.status === 'recovered' ? 'success' : 'secondary'}
              onClick={() => set('recovered')}
              disabled={f.status !== 'verified' && f.status !== 'recovered'}
            >
              <ShieldCheck className="h-5 w-5" /> Mark recovered
            </Button>
          </div>
          <p className="mt-3 text-xs text-stone-500">
            "Mark recovered" unlocks only after you approve a finding.
          </p>

          <div className="mt-4">
            <label htmlFor="note" className="block text-sm font-semibold text-stone-900">
              Notes / question to client
            </label>
            <textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder="e.g. Please confirm the contracted takeaway commission rate."
              className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-green-700"
            />
            <Button
              variant="secondary"
              className="mt-2 w-full"
              disabled={note.trim() === ''}
              onClick={() => {
                addNote(f.id, 'Arvind (CA Reviewer)', note.trim());
                setNote('');
              }}
            >
              Save note
            </Button>
          </div>

          {f.reviewerNotes.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-sm font-semibold text-stone-900">Notes on this finding</p>
              {f.reviewerNotes.map((n, i) => (
                <div key={i} className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3">
                  <p className="text-sm font-semibold text-blue-900">
                    {n.author} {n.askedClient && '· asked the client'}
                  </p>
                  <p className="text-blue-900 mt-0.5">{n.text}</p>
                </div>
              ))}
            </div>
          )}

          <Button variant="ghost" className="mt-4 w-full" onClick={onDone}>
            Back to queue
          </Button>
        </div>
      </div>

      {/* Right: source document */}
      <div className="rounded-2xl bg-white border border-stone-200 shadow-sm overflow-hidden flex flex-col lg:sticky lg:top-20 h-fit">
        <div className="border-b border-stone-200 bg-stone-50 px-5 py-4">
          <p className="font-bold text-stone-900">{doc?.name ?? 'Source document'}</p>
          <p className="text-sm text-stone-500 mt-0.5">{doc?.fileName}</p>
        </div>
        <div className="p-4 space-y-2 overflow-x-auto">
          {doc?.lines.map((l) => {
            const isHot = f.sourceLineRefs.includes(l.ref);
            return (
              <div
                key={l.ref}
                id={`line-${l.ref}`}
                className={`rounded-lg px-3 py-2.5 font-mono text-xs sm:text-sm border transition-all ${
                  isHot
                    ? 'border-amber-400 bg-amber-50 ring-2 ring-amber-300'
                    : 'border-stone-100 bg-stone-50 text-stone-600'
                }`}
              >
                <span className={`font-bold mr-2 ${isHot ? 'text-amber-700' : 'text-stone-400'}`}>
                  [{l.ref}]
                </span>
                <span className={isHot ? 'text-stone-900' : 'text-stone-500'}>{l.text}</span>
              </div>
            );
          })}
        </div>
        <div className="border-t border-stone-200 px-5 py-3 text-xs text-stone-500">
          Highlighted lines are the evidence for this finding.
        </div>
      </div>
    </div>
  );
}

export default function ReviewerWorkspace({ navigate }: { navigate: (v: View) => void }) {
  const { state, updateFinding } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'open' | 'done'>('open');

  const queue = useMemo(
    () =>
      state.findings.filter((f) =>
        filter === 'open'
          ? f.status === 'ai_flagged' || f.status === 'under_review'
          : f.status === 'verified' || f.status === 'rejected' || f.status === 'recovered'
      ),
    [state.findings, filter]
  );

  const selected = state.findings.find((f) => f.id === selectedId) ?? null;

  if (selected) {
    return (
      <div className="min-h-screen bg-stone-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
          <button
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to queue
          </button>
          <h1 className="mt-4 text-2xl font-bold text-stone-900 mb-6">Review finding {selected.id}</h1>
          <Workspace f={selected} onDone={() => setSelectedId(null)} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
        <h1 className="text-3xl font-bold text-stone-900">Reviewer queue</h1>
        <p className="mt-1 text-stone-600">
          Check each AI finding against the source, then approve, fix or reject it.
        </p>

        <div className="mt-5 inline-flex rounded-xl border border-stone-300 bg-white p-1">
          {(['open', 'done'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                filter === k ? 'bg-green-700 text-white' : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {k === 'open' ? 'To review' : 'Closed'}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-3">
          {queue.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setSelectedId(f.id);
                if (f.status === 'ai_flagged') {
                  updateFinding(f.id, { status: 'under_review' });
                }
              }}
              className="w-full text-left rounded-2xl bg-white border border-stone-200 shadow-sm p-5 flex items-center justify-between gap-4 hover:shadow-md hover:border-stone-300 transition-all"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {f.outlet} · {f.id}
                </p>
                <p className="font-bold text-stone-900 text-lg mt-0.5">{f.title}</p>
                <p className="text-stone-600 text-sm mt-1 truncate">{f.what}</p>
                <div className="mt-2">
                  <StatusBadge status={f.status} />
                </div>
              </div>
              <p className="font-bold text-xl text-red-700 shrink-0">{rupees(f.amount)}</p>
            </button>
          ))}
          {queue.length === 0 && (
            <p className="text-center text-stone-500 py-12">
              {filter === 'open' ? 'Queue is clear. Nice work.' : 'Nothing closed yet.'}
            </p>
          )}
        </div>

        <p className="mt-8 text-center text-sm text-stone-500">
          Demo reviewer account. Open a finding to see the source document side by side.
        </p>
        <button
          onClick={() => navigate('landing')}
          className="mt-4 mx-auto block text-sm text-stone-500 hover:text-stone-800"
        >
          Exit demo
        </button>
      </div>
    </div>
  );
}
