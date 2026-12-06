import { useEffect, useState } from 'react';
import { Users, Briefcase, ShieldCheck, Clock, ClipboardList, Banknote, TrendingUp } from 'lucide-react';
import api from '../../services/api';
import { useNotifications } from '../../context/NotificationContext';
import { PageHeader, StatCard, Spinner, StatusBadge, money, fmtDate } from '../../components/ui';

export default function AdminOverview() {
  const { bookingTick } = useNotifications();
  const [s, setS] = useState(null);
  const [a, setA] = useState(null);
  useEffect(() => { api.get('/admin/stats').then((r) => setS(r.data.stats)); api.get('/admin/activity').then((r) => setA(r.data)); }, [bookingTick]);
  if (!s || !a) return <Spinner />;
  const max = Math.max(1, ...s.byStatus.map((x) => x.count));
  return (
    <>
      <PageHeader title="Admin dashboard" sub="All numbers come live from MongoDB" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Customers" value={s.customers} />
        <StatCard icon={Briefcase} label="Providers" value={s.providers} tone="violet" />
        <StatCard icon={ShieldCheck} label="Verified providers" value={s.verified} tone="sky" />
        <StatCard icon={Clock} label="Pending approval" value={s.pending} tone="gold" />
        <StatCard icon={ClipboardList} label="Total bookings" value={s.bookings} />
        <StatCard icon={Banknote} label="Revenue · simulated" value={money(s.revenue.gross)} tone="sky" />
        <StatCard icon={TrendingUp} label={`Commission ${s.revenue.feePercent}%`} value={money(s.revenue.commission)} tone="gold" />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card p-6"><h3 className="mb-4 font-bold">Bookings by status</h3>
          {s.byStatus.length === 0 ? <p className="text-sm text-slate-500">No bookings yet</p> : s.byStatus.map((x) => (
            <div key={x._id} className="mb-3 flex items-center gap-3"><div className="w-28"><StatusBadge status={x._id} /></div><div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700 transition-all" style={{ width: `${(x.count / max) * 100}%` }} /></div><b className="w-6 text-end text-sm">{x.count}</b></div>
          ))}</div>
        <div className="card p-6"><h3 className="mb-4 font-bold">Platform activity</h3>
          <div className="space-y-3">{a.recentBookings.map((b) => <div key={b._id} className="flex items-center justify-between text-sm"><span><b>{b.trackingNumber}</b> · {b.customer?.name}</span><StatusBadge status={b.status} /></div>)}
            {a.recentBookings.length === 0 && <p className="text-sm text-slate-500">No activity yet</p>}</div>
          <h4 className="mb-2 mt-5 text-sm font-semibold text-slate-500">New users</h4>
          <div className="space-y-1 text-sm">{a.recentUsers.map((u) => <p key={u._id}>{u.name} <span className="text-xs capitalize text-slate-400">({u.role}) · {fmtDate(u.createdAt)}</span></p>)}</div></div>
      </div>
    </>
  );
}
