import { useCallback, useRef, useState } from 'react';
import { useApp } from '../store';
import type { View } from '../types';
import { Button } from '../components/ui';
import {
  ArrowLeft,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Lock,
  UploadCloud,
} from 'lucide-react';

const FILE_TYPES = [
  { label: 'Zomato / Swiggy payout statement', hint: 'CSV or PDF' },
  { label: 'POS sales report', hint: 'CSV, Excel or PDF' },
  { label: 'Supplier invoices', hint: 'PDF or photos' },
];

export default function Upload({ navigate }: { navigate: (v: View) => void }) {
  const { state, giveConsent, loadDemoData } = useApp();
  const [dragging, setDragging] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    setPicked(Array.from(e.dataTransfer.files).map((f) => f.name));
  }, []);

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPicked(Array.from(e.target.files ?? []).map((f) => f.name));
  };

  if (!state.consented) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg bg-white rounded-2xl border border-stone-200 shadow-sm p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Lock className="h-7 w-7 text-green-800" />
            <h1 className="text-2xl font-bold text-stone-900">Before your first upload</h1>
          </div>
          <p className="mt-4 text-stone-700 leading-relaxed">
            We need your OK on two things before you send documents:
          </p>
          <ul className="mt-4 space-y-3 text-stone-700">
            <li className="flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-700 shrink-0 mt-0.5" />
              <span>
                <strong>You allow NoClue to read these documents</strong> only to find billing
                mistakes and money leaks for your café.
              </span>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-700 shrink-0 mt-0.5" />
              <span>
                <strong>You understand we never ask for bank logins or passwords.</strong> Only
                statements and invoices. Anyone asking for those is not us.
              </span>
            </li>
          </ul>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button size="lg" className="flex-1" onClick={giveConsent}>
              I agree, continue
            </Button>
            <Button size="lg" variant="secondary" className="flex-1" onClick={() => navigate('owner')}>
              Not now
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
        <button
          onClick={() => navigate('owner')}
          className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to my café
        </button>

        <h1 className="mt-4 text-3xl font-bold text-stone-900">Upload your documents</h1>
        <p className="mt-2 text-stone-600">Drag and drop — we do the rest.</p>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-green-300 bg-green-50 p-4">
          <Lock className="h-5 w-5 text-green-800 shrink-0 mt-0.5" />
          <p className="text-green-900 font-medium">
            We never ask for bank logins or passwords. Only statements and invoices. Never
            share those with anyone.
          </p>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
          className={`mt-6 cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${
            dragging ? 'border-green-700 bg-green-50' : 'border-stone-300 bg-white hover:border-green-600'
          }`}
        >
          <UploadCloud className="h-12 w-12 text-green-800 mx-auto" />
          <p className="mt-3 font-semibold text-lg text-stone-900">
            {dragging ? 'Drop them here' : 'Drag files here, or tap to choose'}
          </p>
          <p className="mt-1 text-sm text-stone-500">Payout statements, POS report, supplier invoices</p>
          <input ref={inputRef} type="file" multiple className="hidden" onChange={onPick} />
        </div>

        {picked.length > 0 && (
          <div className="mt-4 space-y-2">
            {picked.map((f) => (
              <div key={f} className="flex items-center gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3">
                {f.endsWith('.pdf') ? (
                  <FileText className="h-5 w-5 text-red-600" />
                ) : (
                  <FileSpreadsheet className="h-5 w-5 text-green-700" />
                )}
                <span className="text-stone-800 text-sm break-all">{f}</span>
              </div>
            ))}
            <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3">
              This is a demo — real file reading is switched off. Use the button below to load
              sample café data instead.
            </p>
          </div>
        )}

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {FILE_TYPES.map((t) => (
            <div key={t.label} className="rounded-xl bg-white border border-stone-200 p-4">
              <p className="font-semibold text-stone-900 text-sm">{t.label}</p>
              <p className="text-xs text-stone-500 mt-1">{t.hint}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-white border border-stone-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-bold text-stone-900">Just exploring?</p>
            <p className="text-stone-600 text-sm mt-1">
              Load a fictional 3-outlet café chain with planted billing mistakes already "uploaded".
            </p>
          </div>
          <Button size="lg" onClick={() => { loadDemoData(); navigate('owner'); }}>
            Load demo café data
          </Button>
        </div>
      </div>
    </div>
  );
}
