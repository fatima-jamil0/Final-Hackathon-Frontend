import { Loader2, Star, X, CheckCircle2 } from 'lucide-react';
import { usePrefs } from '../context/PrefsContext';

export const money = (n) => 'Rs ' + Number(n || 0).toLocaleString('en-PK');
export const fmtDate = (d) => new Date(d).toLocaleString('en-PK', { dateStyle: 'medium', timeStyle: 'short' });

export const Spinner = () => (
  <div className="flex justify-center py-16"><Loader2 className="h-8 w-8 animate-spin text-brand-600" /></div>
);

const colors = {
  requested: 'bg-amber-100 text-amber-700', accepted: 'bg-sky-100 text-sky-700', on_the_way: 'bg-indigo-100 text-indigo-700',
  in_progress: 'bg-violet-100 text-violet-700', completed: 'bg-emerald-100 text-emerald-700', cancelled: 'bg-rose-100 text-rose-700',
  pending: 'bg-amber-100 text-amber-700', approved: 'bg-emerald-100 text-emerald-700', rejected: 'bg-rose-100 text-rose-700',
  paid: 'bg-emerald-100 text-emerald-700', unpaid: 'bg-slate-100 text-slate-600', refunded: 'bg-sky-100 text-sky-700', processing: 'bg-amber-100 text-amber-700',
};
export function StatusBadge({ status }) {
  const { t } = usePrefs();
  return <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${colors[status] || 'bg-slate-100 text-slate-600'}`}>{t('status_' + status)}</span>;
}

export function Stars({ value = 0, count }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <Star className="h-4 w-4 fill-gold-500 text-gold-500" />
      <b>{value ? Number(value).toFixed(1) : 'New'}</b>
      {count !== undefined && <span className="text-slate-400">({count})</span>}
    </span>
  );
}

export function StatCard({ icon: Icon, label, value, tone = 'brand' }) {
  const tones = { brand: 'bg-brand-100 text-brand-700', gold: 'bg-amber-100 text-amber-700', sky: 'bg-sky-100 text-sky-700', rose: 'bg-rose-100 text-rose-700', violet: 'bg-violet-100 text-violet-700' };
  return (
    <div className="card-hover flex items-center gap-4 p-5">
      <div className={`grid h-12 w-12 place-items-center rounded-2xl ${tones[tone]}`}><Icon className="h-6 w-6" /></div>
      <div><p className="text-sm text-slate-500">{label}</p><p className="font-display text-2xl font-bold">{value}</p></div>
    </div>
  );
}

export const PageHeader = ({ title, sub, children }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div><h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>{sub && <p className="mt-1 text-slate-500">{sub}</p>}</div>
    {children}
  </div>
);

export const Empty = ({ text = 'Nothing here yet', emoji = '🗂️' }) => (
  <div className="card grid place-items-center gap-2 py-14 text-center text-slate-500"><span className="text-4xl">{emoji}</span><p>{text}</p></div>
);

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="card fade-up max-h-[90vh] w-full max-w-lg overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between"><h3 className="text-lg font-bold">{title}</h3><button onClick={onClose} className="rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-800"><X className="h-5 w-5" /></button></div>
        {children}
      </div>
    </div>
  );
}

// Shows every status change saved in MongoDB (statusHistory)
export function BookingTimeline({ history = [] }) {
  const { t } = usePrefs();
  return (
    <ol className="relative ml-3 space-y-4 border-l-2 border-brand-200 pl-6 rtl:ml-0 rtl:mr-3 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-6">
      {history.map((h, i) => (
        <li key={i} className="relative">
          <CheckCircle2 className="absolute -left-[34px] h-5 w-5 rounded-full bg-white text-brand-600 dark:bg-slate-900 rtl:-right-[34px] rtl:left-auto" />
          <p className="text-sm font-semibold">{t('status_' + h.status)}</p>
          <p className="text-xs text-slate-500">{fmtDate(h.at)}{h.note ? ` · ${h.note}` : ''}</p>
        </li>
      ))}
    </ol>
  );
}
