import { useState } from 'react';
import { useApp } from '../store';
import type { View } from '../types';
import { Button, StatusBadge } from '../components/ui';
import {
  ArrowLeft,
  Check,
  Database,
  Eye,
  FileClock,
  Globe,
  KeyRound,
  Lock,
  PhoneOff,
  ShieldCheck,
  Trash2,
} from 'lucide-react';

function fmt(at: string): string {
  return new Date(at).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function Privacy({ navigate }: { navigate: (v: View) => void }) {
  const { state, session, resetAll } = useApp();
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
        <button
          onClick={() => navigate(session ? (session.role === 'owner' ? 'owner' : 'reviewer') : 'landing')}
          className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <h1 className="mt-4 text-3xl font-bold text-stone-900">Privacy & Security, in plain words</h1>
        <p className="mt-2 text-stone-600">
          What we do with your documents, and what we never do. Built with India's DPDP Act
          requirements in mind.
        </p>

        <div className="mt-8 grid gap-4">
          {[
            {
              icon: Eye,
              title: 'Only the right people see your data',
              text: "You (the owner) see only your café's findings. Our reviewers see documents only for cafés they are assigned to check. Nobody else can open your file.",
            },
            {
              icon: Lock,
              title: 'Encrypted in transit and at rest',
              text: 'Documents travel over an encrypted connection and are stored encrypted. The keys are not shared with anyone inside the team.',
            },
            {
              icon: KeyRound,
              title: 'We never ask for bank logins or passwords',
              text: 'No exceptions. Payout statements and supplier invoices are enough. If anyone claiming to be NoClue asks for your bank password, it is not us — hang up and tell us.',
            },
            {
              icon: PhoneOff,
              title: 'Phone and bank details stay masked',
              text: 'Wherever a phone number or account number appears in a document, it is shown to reviewers with most digits hidden (for example ******4521). Reviewers never see the full number.',
            },
            {
              icon: Globe,
              title: 'Your data stays in India',
              text: 'Documents and findings are stored on servers located in India. They are not sent or copied outside the country.',
            },
            {
              icon: Database,
              title: 'You can delete everything',
              text: 'One button, below. Delete my data removes your documents, findings and history. We keep nothing back and no copy survives.',
            },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl bg-white border border-stone-200 p-5 flex gap-4">
              <div className="h-11 w-11 shrink-0 rounded-xl bg-green-100 border border-green-300 flex items-center justify-center">
                <c.icon className="h-5 w-5 text-green-800" />
              </div>
              <div>
                <p className="font-bold text-stone-900">{c.title}</p>
                <p className="mt-1 text-stone-600 leading-relaxed">{c.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-stone-200 bg-stone-50 flex items-center gap-2">
            <FileClock className="h-5 w-5 text-stone-700" />
            <p className="font-bold text-stone-900">Audit log</p>
            <span className="ml-auto text-xs text-stone-500">latest {state.auditLog.length}</span>
          </div>
          <div className="divide-y divide-stone-100">
            {state.auditLog.length === 0 && (
              <p className="px-5 py-6 text-sm text-stone-500">
                No activity yet. Actions appear here as soon as you or a reviewer use the app.
              </p>
            )}
            {state.auditLog.map((e, i) => (
              <div key={i} className="px-5 py-3 flex items-start gap-3 text-sm">
                <span className="text-stone-400 shrink-0 w-28 sm:w-36">{fmt(e.at)}</span>
                <span className="font-semibold text-stone-800 shrink-0 w-36 sm:w-44 truncate">{e.actor}</span>
                <span className="text-stone-600">{e.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border-2 border-red-200 bg-red-50 p-5">
          <p className="flex items-center gap-2 font-bold text-red-800">
            <Trash2 className="h-5 w-5" /> Delete my data
          </p>
          <p className="mt-2 text-red-900">
            Removes all demo documents, findings, notes and the activity log from this browser.
            This cannot be undone.
          </p>
          {confirming ? (
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <Button
                variant="danger"
                onClick={() => {
                  resetAll();
                  navigate('landing');
                }}
              >
                Yes, delete everything
              </Button>
              <Button variant="secondary" onClick={() => setConfirming(false)}>
                Keep my data
              </Button>
            </div>
          ) : (
            <Button variant="danger" className="mt-4" onClick={() => setConfirming(true)}>
              Delete my data
            </Button>
          )}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-green-300 bg-green-50 p-4">
          <ShieldCheck className="h-5 w-5 text-green-800 shrink-0 mt-0.5" />
          <p className="text-green-900 text-sm leading-relaxed">
            Built with India's DPDP Act requirements in mind: clear consent before uploads,
            purpose-limited use, data location in India, masked identifiers, and deletion on
            request. This demo makes no certification claims.
          </p>
        </div>
        <div className="mt-6 mb-10 flex justify-center">
          <StatusBadge status="verified" className="!px-4 !py-2" />
        </div>
        <p className="mb-12 -mt-3 text-center text-xs text-stone-400 flex items-center justify-center gap-1">
          <Check className="h-3 w-3" /> Demo page — controls shown reflect the real product design.
        </p>
      </div>
    </div>
  );
}
