import { useState } from 'react';
import { useApp } from '../store';
import type { View } from '../types';
import { Coffee, Lock, LogOut, Menu, MessageCircle, X } from 'lucide-react';
import { Button } from './ui';

export default function Header({ navigate, current }: { navigate: (v: View) => void; current: View }) {
  const { session, logout, state } = useApp();
  const [open, setOpen] = useState(false);

  const links = [
    { label: 'My café', view: 'owner' as View, show: session?.role === 'owner' },
    { label: 'Upload', view: 'upload' as View, show: session?.role === 'owner' },
    { label: 'Reviewer queue', view: 'reviewer' as View, show: session?.role === 'reviewer' },
    { label: 'Privacy & Security', view: 'privacy' as View, show: true },
  ].filter((l) => l.show);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-stone-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <button onClick={() => navigate(session ? (session.role === 'owner' ? 'owner' : 'reviewer') : 'landing')} className="flex items-center gap-2">
          <Coffee className="h-7 w-7 text-green-800" />
          <span className="text-xl font-bold tracking-tight text-stone-900">NoClue</span>
        </button>

        <div className="hidden sm:flex items-center gap-2">
          {links.map((l) => (
            <button
              key={l.view}
              onClick={() => navigate(l.view)}
              className={`px-4 py-2 rounded-xl font-semibold transition-colors ${
                current === l.view ? 'bg-green-100 text-green-900' : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {l.label}
            </button>
          ))}
          {session && (
            <div className="flex items-center gap-2 ml-2 pl-2 border-l border-stone-200">
              <span className="text-sm text-stone-600 max-w-44 truncate">{session.name}</span>
              <button
                onClick={() => logout('You signed out')}
                className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 hover:text-stone-800"
                aria-label="Sign out"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          )}
          {session?.role === 'owner' && state.loaded && <TalkToReviewer />}
        </div>

        <button className="sm:hidden p-2 text-stone-700" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="sm:hidden border-t border-stone-200 px-4 py-3 flex flex-col gap-2 bg-white">
          {links.map((l) => (
            <button
              key={l.view}
              onClick={() => { navigate(l.view); setOpen(false); }}
              className={`text-left px-4 py-3 rounded-xl font-semibold ${
                current === l.view ? 'bg-green-100 text-green-900' : 'text-stone-700'
              }`}
            >
              {l.label}
            </button>
          ))}
          {session && (
            <button
              onClick={() => { logout('You signed out'); navigate('landing'); }}
              className="text-left px-4 py-3 rounded-xl font-semibold text-red-700"
            >
              Sign out
            </button>
          )}
          {session?.role === 'owner' && state.loaded && (
            <button
              onClick={() => { navigate('owner'); setOpen(false); }}
              className="text-left px-4 py-3 rounded-xl font-semibold text-green-800"
            >
              Talk to our reviewer
            </button>
          )}
        </div>
      )}
    </header>
  );
}

function TalkToReviewer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-xl bg-green-700 px-3 py-2 text-sm font-semibold text-white hover:bg-green-800 transition-colors"
      >
        <MessageCircle className="h-4 w-4" /> Talk to our reviewer
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50" onClick={() => setOpen(false)}>
          <div
            className="w-full max-w-md rounded-2xl bg-white shadow-xl border border-stone-200 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-green-800" />
              <p className="font-bold text-lg text-stone-900">Talk to our reviewer</p>
            </div>
            <p className="mt-3 text-stone-600 leading-relaxed">
              This is a demo, so no real chat is connected. In the live product this opens a
              private chat with your assigned CA reviewer — usually Arvind — who verifies your
              findings. Replies come within one working day.
            </p>
            <Button className="mt-5 w-full" onClick={() => setOpen(false)}>
              Got it
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
