import { useEffect, useState } from 'react';
import { AppProvider, useApp } from './store';
import type { View } from './types';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Upload from './pages/Upload';
import OwnerReport from './pages/OwnerReport';
import ReviewerWorkspace from './pages/ReviewerWorkspace';
import Privacy from './pages/Privacy';
import Header from './components/Header';
import SessionTimer from './components/SessionTimer';

function Shell() {
  const { session, state } = useApp();
  const [view, setView] = useState<View>('landing');

  const navigate = (v: View) => {
    setView(v);
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    if (!session && (view === 'owner' || view === 'upload' || view === 'reviewer')) {
      setView('login');
    }
    if (session?.role === 'owner' && view === 'reviewer') setView('owner');
    if (session?.role === 'reviewer' && (view === 'owner' || view === 'upload')) setView('reviewer');
  }, [session, view]);

  const showHeader = view !== 'landing' && view !== 'login';

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {showHeader && <Header navigate={navigate} current={view} />}
      {view === 'landing' && <Landing navigate={navigate} />}
      {view === 'login' && <Login navigate={navigate} />}
      {view === 'upload' && <Upload navigate={navigate} />}
      {view === 'owner' && <OwnerReport navigate={navigate} />}
      {view === 'reviewer' && <ReviewerWorkspace navigate={navigate} />}
      {view === 'privacy' && <Privacy navigate={navigate} />}
      <SessionTimer />
      {session?.role === 'owner' && !state.loaded && view === 'owner' && <FirstTimeGuide />}
    </div>
  );
}

function FirstTimeGuide() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem('noclue-guide-dismissed') === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const steps = [
    { n: 1, title: 'Upload', text: 'Send your payout statements, POS report and supplier invoices. Drag, drop, done.' },
    { n: 2, title: 'We check', text: 'AI flags suspicious lines; a CA verifies every finding before you see it.' },
    { n: 3, title: 'You recover', text: 'Get plain-words steps, a ready dispute message and your money back.' },
  ];

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem('noclue-guide-dismissed', '1');
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-4">
      <div className="mx-auto max-w-3xl rounded-2xl bg-stone-900 text-white shadow-xl border border-stone-700 p-5">
        <div className="flex items-start justify-between gap-4">
          <p className="font-bold">First time? Here's the whole idea in 3 steps</p>
          <button onClick={dismiss} className="text-stone-400 hover:text-white text-sm font-semibold shrink-0">
            Got it
          </button>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-xl bg-stone-800 p-3">
              <p className="text-green-400 font-bold text-sm">Step {s.n}: {s.title}</p>
              <p className="text-sm text-stone-300 mt-1 leading-snug">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
