import { useMemo } from 'react';
import { useApp, computeFees, FEE_MODEL } from '../store';
import { rupees } from './ui';
import { BadgeIndianRupee, TrendingUp, Wallet } from 'lucide-react';

export default function SavingsTracker() {
  const { state } = useApp();

  const { expected, confirmed } = useMemo(() => {
    const verified = state.findings
      .filter((f) => f.status === 'verified')
      .reduce((s, f) => s + f.amount, 0);
    const recovered = state.findings
      .filter((f) => f.status === 'recovered')
      .reduce((s, f) => s + f.amount, 0);
    return { expected: verified + recovered, confirmed: recovered };
  }, [state.findings]);

  const fees = computeFees(confirmed);
  const net = confirmed - fees.total;

  return (
    <div className="rounded-2xl bg-white border border-stone-200 shadow-sm p-5">
      <div className="flex items-center gap-2">
        <Wallet className="h-5 w-5 text-green-800" />
        <h2 className="font-bold text-stone-900 text-lg">Savings tracker</h2>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
          <p className="text-sm text-blue-900 flex items-center gap-1.5">
            <TrendingUp className="h-4 w-4" /> Expected recovery
          </p>
          <p className="text-2xl font-bold text-blue-900 mt-1">{rupees(expected)}</p>
          <p className="text-xs text-blue-800 mt-0.5">verified + in progress</p>
        </div>
        <div className="rounded-xl border border-green-300 bg-green-50 p-4">
          <p className="text-sm text-green-900">Confirmed recovery</p>
          <p className="text-2xl font-bold text-green-800 mt-1">{rupees(confirmed)}</p>
          <p className="text-xs text-green-800 mt-0.5">back in your account</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-4">
        <p className="flex items-center gap-2 text-sm font-semibold text-stone-900">
          <BadgeIndianRupee className="h-4 w-4" /> Our fee ({FEE_MODEL.description})
        </p>
        <div className="mt-3 space-y-1.5 text-sm text-stone-700">
          <p className="flex justify-between">
            <span>Audit fee (per cycle)</span>
            <span className="font-semibold">{rupees(fees.auditFee)}</span>
          </p>
          <p className="flex justify-between">
            <span>15% of confirmed recovery ({rupees(confirmed)})</span>
            <span className="font-semibold">{rupees(fees.share)}</span>
          </p>
          <p className="flex justify-between border-t border-stone-300 pt-1.5 font-bold text-stone-900">
            <span>Total fee</span>
            <span>{rupees(fees.total)}</span>
          </p>
          <p className="flex justify-between pt-1 font-bold text-green-800">
            <span>Your net saving</span>
            <span>{rupees(net)}</span>
          </p>
        </div>
        <p className="mt-3 text-xs text-stone-500">
          If we find nothing, you pay only the audit fee. The 15% applies only to money actually
          confirmed as recovered.
        </p>
      </div>
    </div>
  );
}
