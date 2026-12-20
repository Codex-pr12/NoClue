import { useState } from 'react';
import { useApp } from '../store';
import type { Role, View } from '../types';
import { Button } from '../components/ui';
import { ArrowLeft, Coffee, FileSearch, Store } from 'lucide-react';

export default function Login({ navigate }: { navigate: (v: View) => void }) {
  const { login } = useApp();
  const [role, setRole] = useState<Role | null>(null);
  const [name, setName] = useState('');

  const submit = () => {
    if (!role) return;
    login(role);
    navigate(role === 'owner' ? 'owner' : 'reviewer');
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <div className="p-4">
        <button
          onClick={() => navigate('landing')}
          className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 pb-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Coffee className="h-10 w-10 text-green-800 mx-auto" />
            <h1 className="mt-3 text-3xl font-bold text-stone-900">Sign in to NoClue</h1>
            <p className="mt-2 text-stone-600">Demo sign-in — pick a role, no password needed.</p>
          </div>

          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setRole('owner')}
              className={`w-full text-left rounded-2xl border-2 p-5 transition-all ${
                role === 'owner'
                  ? 'border-green-700 bg-green-50 shadow-sm'
                  : 'border-stone-200 bg-white hover:border-stone-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Store className={`h-6 w-6 ${role === 'owner' ? 'text-green-800' : 'text-stone-400'}`} />
                <div>
                  <p className="font-bold text-stone-900">I'm a café owner</p>
                  <p className="text-sm text-stone-600">See my café's leaks and recovery steps</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setRole('reviewer')}
              className={`w-full text-left rounded-2xl border-2 p-5 transition-all ${
                role === 'reviewer'
                  ? 'border-green-700 bg-green-50 shadow-sm'
                  : 'border-stone-200 bg-white hover:border-stone-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <FileSearch className={`h-6 w-6 ${role === 'reviewer' ? 'text-green-800' : 'text-stone-400'}`} />
                <div>
                  <p className="font-bold text-stone-900">I'm a CA reviewer</p>
                  <p className="text-sm text-stone-600">Verify AI findings against source lines</p>
                </div>
              </div>
            </button>

            <div>
              <label htmlFor="demo-name" className="block text-sm font-medium text-stone-700 mb-1">
                Your name (optional)
              </label>
              <input
                id="demo-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya"
                className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-green-700"
              />
            </div>

            <Button size="lg" className="w-full" onClick={submit} disabled={!role}>
              Continue as {role === 'owner' ? 'owner' : role === 'reviewer' ? 'reviewer' : '…'}
            </Button>
            <p className="text-center text-xs text-stone-500">
              Demo only. Any name works — nothing is stored on a server.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
