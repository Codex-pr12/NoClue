import type { ReactNode } from 'react';
import type { FindingStatus } from '../types';
import { AlertTriangle, CheckCircle2, Clock, ShieldCheck, XCircle } from 'lucide-react';

export function rupees(n: number): string {
  return 'Rs ' + n.toLocaleString('en-IN');
}

export function statusMeta(status: FindingStatus): {
  label: string;
  color: string;
  dot: string;
} {
  switch (status) {
    case 'ai_flagged':
      return {
        label: 'AI flagged',
        color: 'bg-amber-100 text-amber-900 border-amber-300',
        dot: 'bg-amber-500',
      };
    case 'under_review':
      return {
        label: 'Under human review',
        color: 'bg-blue-100 text-blue-900 border-blue-300',
        dot: 'bg-blue-500',
      };
    case 'verified':
      return {
        label: 'Verified by CA reviewer',
        color: 'bg-green-100 text-green-900 border-green-300',
        dot: 'bg-green-600',
      };
    case 'rejected':
      return {
        label: 'Rejected (not a leak)',
        color: 'bg-gray-200 text-gray-700 border-gray-300',
        dot: 'bg-gray-500',
      };
    case 'recovered':
      return {
        label: 'Recovered',
        color: 'bg-green-600 text-white border-green-700',
        dot: 'bg-green-800',
      };
  }
}

export function StatusBadge({ status, className = '' }: { status: FindingStatus; className?: string }) {
  const meta = statusMeta(status);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${meta.color} ${className}`}
    >
      <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
      {meta.label}
    </span>
  );
}

export function ConfidenceTag({ score }: { score: number }) {
  const pct = Math.round(score * 100);
  const low = score < 0.6;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${
        low
          ? 'border-amber-300 bg-amber-50 text-amber-900'
          : 'border-green-300 bg-green-50 text-green-900'
      }`}
    >
      {low ? <AlertTriangle className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
      {low ? `Low confidence (${pct}%) — needs human review` : `${pct}% confidence`}
    </span>
  );
}

export function StatusIcon({ status }: { status: FindingStatus }) {
  const cls = 'h-5 w-5 shrink-0';
  switch (status) {
    case 'ai_flagged':
      return <AlertTriangle className={`${cls} text-amber-600`} />;
    case 'under_review':
      return <Clock className={`${cls} text-blue-600`} />;
    case 'verified':
      return <CheckCircle2 className={`${cls} text-green-600`} />;
    case 'rejected':
      return <XCircle className={`${cls} text-gray-400`} />;
    case 'recovered':
      return <CheckCircle2 className={`${cls} text-green-800`} />;
  }
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'success' | 'danger';
  size?: 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  const sizes = { md: 'px-5 py-2.5 text-base', lg: 'px-7 py-4 text-lg' };
  const variants = {
    primary:
      'bg-green-700 text-white hover:bg-green-800 active:scale-[0.98] focus-visible:ring-green-700 shadow-sm hover:shadow',
    secondary:
      'bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 active:scale-[0.98] focus-visible:ring-gray-400',
    ghost: 'text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-300',
    success:
      'bg-green-700 text-white hover:bg-green-800 active:scale-[0.98] focus-visible:ring-green-700',
    danger:
      'bg-white text-red-700 border border-red-300 hover:bg-red-50 active:scale-[0.98] focus-visible:ring-red-400',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
