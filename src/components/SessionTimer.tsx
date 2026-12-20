import { useEffect, useState } from 'react';
import { useApp, SESSION_WARNING_MS, SESSION_TIMEOUT_MS } from '../store';
import { Button } from './ui';
import { Clock, LogOut } from 'lucide-react';

export default function SessionTimer() {
  const { session, logout, touchSession } = useApp();
  const [left, setLeft] = useState(0);

  const active = session !== null;
  const expiringSoon = active && SESSION_TIMEOUT_MS - (Date.now() - session!.loginAt) < SESSION_WARNING_MS;

  useEffect(() => {
    if (!active) return;
    const tick = window.setInterval(() => {
      const msLeft = SESSION_TIMEOUT_MS - (Date.now() - session!.loginAt);
      setLeft(Math.max(0, Math.ceil(msLeft / 1000)));
    }, 1000);
    return () => window.clearInterval(tick);
  }, [active, session]);

  if (!active || !expiringSoon) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-stone-900/50">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl border border-stone-200 p-6">
        <div className="flex items-center gap-3">
          <Clock className="h-6 w-6 text-amber-600" />
          <p className="font-bold text-lg text-stone-900">Still there?</p>
        </div>
        <p className="mt-2 text-stone-600">
          For your security, we sign you out after 15 minutes of inactivity. Your session ends in{' '}
          <strong className="text-stone-900">{left} seconds</strong>.
        </p>
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <Button className="flex-1" onClick={touchSession}>
            I'm still here
          </Button>
          <Button
            variant="secondary"
            className="flex-1"
            onClick={() => logout('You signed out from the session reminder')}
          >
            <LogOut className="h-4 w-4" /> Sign out now
          </Button>
        </div>
      </div>
    </div>
  );
}
