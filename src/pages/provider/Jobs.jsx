import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Check, X, Navigation, Play, Flag, Phone, MapPin } from 'lucide-react';
import api, { errMsg } from '../../services/api';
import { useNotifications } from '../../context/NotificationContext';
import { PageHeader, Spinner, StatusBadge, BookingTimeline, Empty, money, fmtDate } from '../../components/ui';

const tabs = ['all', 'requested', 'active', 'completed', 'cancelled'];

export default function ProviderJobs() {
  const { bookingTick } = useNotifications();
  const [jobs, setJobs] = useState(null);
  const [tab, setTab] = useState('all');
  const load = () => api.get('/bookings/mine').then((r) => setJobs(r.data.bookings));
  useEffect(() => { load(); }, [bookingTick]);

  const move = async (b, status) => {
    try { await api.patch(`/bookings/${b._id}/status`, { status }); toast.success('Status updated'); load(); } catch (e) { toast.error(errMsg(e)); }
  };
  if (!jobs) return <Spinner />;
  const show = jobs.filter((j) => tab === 'all' || (tab === 'active' ? ['accepted', 'on_the_way', 'in_progress'].includes(j.status) : j.status === tab));

  return (
    <>
      <PageHeader title="Jobs" sub="Accept requests and update progress" />
      <div className="mb-5 flex flex-wrap gap-2">{tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${tab === t ? 'bg-brand-600 text-white' : 'bg-white hover:bg-brand-50 dark:bg-slate-900'}`}>{t}</button>)}</div>
      {show.length === 0 ? <Empty emoji="📭" text="No jobs here" /> : (
        <div className="space-y-4">{show.map((b) => (
          <div key={b._id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1"><p className="font-display text-sm font-bold text-brand-700 dark:text-brand-300">{b.trackingNumber}</p><p className="text-lg font-bold">{b.serviceTitle}</p>
                <p className="text-sm text-slate-500">{b.customer?.name} · {fmtDate(b.scheduledDate)}</p>
                <p className="flex items-center gap-1 text-xs text-slate-400"><MapPin className="h-3.5 w-3.5" />{b.address}{b.area ? `, ${b.area}` : ''}</p>
                {b.customer?.phone && <p className="flex items-center gap-1 text-xs text-slate-400"><Phone className="h-3.5 w-3.5" />{b.customer.phone}</p>}
                {b.notes && <p className="text-xs italic text-slate-500">“{b.notes}”</p>}</div>
              <div className="space-y-2 text-end"><p className="text-xl font-bold">{money(b.price)}</p><div className="flex justify-end gap-2"><StatusBadge status={b.status} /><StatusBadge status={b.paymentStatus} /></div></div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {b.status === 'requested' && <><button onClick={() => move(b, 'accepted')} className="btn-primary btn-sm"><Check className="h-4 w-4" /> Accept</button><button onClick={() => move(b, 'cancelled')} className="btn-danger btn-sm"><X className="h-4 w-4" /> Reject</button></>}
              {b.status === 'accepted' && <><button onClick={() => move(b, 'on_the_way')} className="btn-primary btn-sm"><Navigation className="h-4 w-4" /> I'm on the way</button><button onClick={() => move(b, 'cancelled')} className="btn-ghost btn-sm text-rose-600">Cancel</button></>}
              {b.status === 'on_the_way' && <button onClick={() => move(b, 'in_progress')} className="btn-primary btn-sm"><Play className="h-4 w-4" /> Start work</button>}
              {b.status === 'in_progress' && <button onClick={() => move(b, 'completed')} className="btn-gold btn-sm"><Flag className="h-4 w-4" /> Mark completed</button>}
            </div>
            <details className="mt-4"><summary className="cursor-pointer text-sm font-medium text-brand-600">Status history</summary><div className="mt-4"><BookingTimeline history={b.statusHistory} /></div></details>
          </div>
        ))}</div>
      )}
    </>
  );
}
