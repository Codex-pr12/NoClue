import { useState } from 'react';
import type { View } from '../types';
import { Button } from '../components/ui';
import {
  ArrowRight,
  Bot,
  Coffee,
  FileCheck2,
  IndianRupee,
  Lock,
  Menu,
  ShieldCheck,
  UploadCloud,
  X,
} from 'lucide-react';

const STEPS = [
  {
    icon: UploadCloud,
    title: '1. Upload',
    text: 'Send us your Zomato/Swiggy payout statements, POS report and supplier invoices. Drag, drop, done.',
  },
  {
    icon: Bot,
    title: '2. AI first pass',
    text: 'Our system scans every line and flags money that looks like it leaked: double refunds, wrong commissions, duplicate bills.',
  },
  {
    icon: FileCheck2,
    title: '3. A real CA verifies',
    text: 'A human chartered accountant checks each finding against the source line before you ever see it.',
  },
  {
    icon: IndianRupee,
    title: '4. Recover your money',
    text: 'You get a plain-words report with the exact rupee amount and the steps to get it back.',
  },
];

export default function Landing({ navigate }: { navigate: (v: View) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-stone-50/95 backdrop-blur border-b border-stone-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coffee className="h-7 w-7 text-green-800" />
            <span className="text-xl font-bold tracking-tight text-stone-900">NoClue</span>
            <span className="hidden sm:inline text-sm text-stone-500">Find. Fix. Save.</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-stone-700 font-medium">
            <a href="#how" className="hover:text-green-800 transition-colors">How it works</a>
            <a href="#trust" className="hover:text-green-800 transition-colors">Why trust us</a>
            <Button onClick={() => navigate('login')} className="!py-2">Sign in</Button>
          </nav>
          <button
            className="md:hidden p-2 text-stone-700"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-stone-200 px-4 py-3 flex flex-col gap-3 bg-stone-50">
            <a href="#how" onClick={() => setMenuOpen(false)} className="font-medium text-stone-700">How it works</a>
            <a href="#trust" onClick={() => setMenuOpen(false)} className="font-medium text-stone-700">Why trust us</a>
            <Button onClick={() => { setMenuOpen(false); navigate('login'); }}>Sign in</Button>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-20 text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-green-100 border border-green-300 px-4 py-1.5 text-sm font-semibold text-green-900 mb-6">
          <ShieldCheck className="h-4 w-4" /> Built for Indian cafés and restaurants
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-stone-900 leading-[1.15] max-w-3xl mx-auto">
          Your café is losing money every month.
          <span className="text-green-800"> You just have no clue where.</span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
          Delivery apps overcharge. Suppliers double-bill. Refunds get deducted twice.
          NoClue finds the leaks in your payout statements and invoices — then a real
          CA verifies every rupee before you act.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" onClick={() => navigate('login')}>
            Get a free sample check <ArrowRight className="h-5 w-5" />
          </Button>
          <p className="text-sm text-stone-500">No bank details. No card. Just your statements.</p>
        </div>
        <div className="mt-12 grid grid-cols-3 max-w-2xl mx-auto gap-4">
          {[
            ['Rs 18,400', 'average found per outlet / month'],
            ['5 leak types', 'we check every line'],
            ['100% human verified', 'before you see a rupee figure'],
          ].map(([big, small]) => (
            <div key={small} className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm">
              <p className="text-lg sm:text-2xl font-bold text-green-800">{big}</p>
              <p className="text-xs sm:text-sm text-stone-500 mt-1 leading-snug">{small}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-white border-y border-stone-200 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-stone-900">How it works</h2>
          <p className="text-center text-stone-600 mt-3 text-lg">Four steps. Plain words. No jargon.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-stone-200 bg-stone-50 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="h-12 w-12 rounded-xl bg-green-100 border border-green-300 flex items-center justify-center">
                  <s.icon className="h-6 w-6 text-green-800" />
                </div>
                <h3 className="mt-4 font-bold text-lg text-stone-900">{s.title}</h3>
                <p className="mt-2 text-stone-600 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="trust" className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">Why café owners trust us</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3 text-left">
            {[
              {
                icon: FileCheck2,
                title: 'A CA signs off',
                text: 'Nothing reaches you until a chartered accountant has checked it line by line. AI only does the first pass.',
              },
              {
                icon: Lock,
                title: 'We never touch your bank',
                text: 'We never ask for bank logins, passwords or card details. Only statements and invoices.',
              },
              {
                icon: IndianRupee,
                title: 'Rupee-accurate',
                text: 'Every finding shows the exact rupee amount and the exact line it came from. You can verify us against the source.',
              },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl bg-white border border-stone-200 p-6 shadow-sm">
                <c.icon className="h-7 w-7 text-green-800" />
                <h3 className="mt-3 font-bold text-lg text-stone-900">{c.title}</h3>
                <p className="mt-2 text-stone-600 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-2xl bg-green-800 text-white p-8 sm:p-10">
            <p className="text-xl sm:text-2xl font-semibold leading-snug">
              "Found Rs 52,300 in my first month. One double refund, one wrong commission
              rate. I would never have caught them."
            </p>
            <p className="mt-4 text-green-200">— Demo quote from a fictional café owner</p>
            <Button size="lg" className="mt-8 !bg-white !text-green-800 hover:!bg-green-50" onClick={() => navigate('login')}>
              Get a free sample check <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200 py-8 text-center text-sm text-stone-500">
        NoClue — pitch demo. All cafés, statements and numbers on this site are synthetic sample data.
      </footer>
    </div>
  );
}
