import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, CheckCircle2, Clock, Wallet } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { PageHeader, StatCard, Spinner, StatusBadge, Empty, money, fmtDate } from '../../components/ui';

export default function CustomerOverview() {
  const { user } = useAuth();
  const { bookingTick } = useNotifications();
  const [list, setList] = useState(null);
  useEffect(() => { api.get('/bookings/mine').then((r) => setList(r.data.bookings)); }, [bookingTick]);
  if (!list) return <Spinner />;
  const active = list.filter((b) => !['completed', 'cancelled'].includes(b.status)).length;
  return (
    <>
      <PageHeader title={`Hello, ${user.name.split(' ')[0]} 👋`} sub="Here is what's happening with your bookings"><Link to="/services" className="btn-primary">Book a service</Link></PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={ClipboardList} label="Total bookings" value={list.length} />
        <StatCard icon={Clock} label="Active" value={active} tone="gold" />
        <StatCard icon={CheckCircle2} label="Completed" value={list.filter((b) => b.status === 'completed').length} tone="sky" />
        <StatCard icon={Wallet} label="Wallet (simulated)" value={money(user.walletBalance)} tone="violet" />
      </div>
      <h2 className="mb-3 mt-8 text-xl font-bold">Recent bookings</h2>
      {list.length === 0 ? <Empty emoji="🛎️" text="No bookings yet. Find a service to get started!" /> : (
        <div className="grid gap-3">{list.slice(0, 5).map((b) => (
          <div key={b._id} className="card flex flex-wrap items-center justify-between gap-3 p-4"><div><p className="font-bold">{b.serviceTitle}</p><p className="text-xs text-slate-500">{b.trackingNumber} · {fmtDate(b.scheduledDate)}</p></div><div className="flex items-center gap-3"><b>{money(b.price)}</b><StatusBadge status={b.status} /></div></div>
        ))}</div>
      )}
    </>
  );
}
