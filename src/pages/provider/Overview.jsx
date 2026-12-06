import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Inbox, Hammer, CheckCircle2, Banknote, ShieldCheck, ShieldAlert, Clock } from 'lucide-react';
import api from '../../services/api';
import { useNotifications } from '../../context/NotificationContext';
import { PageHeader, StatCard, Spinner, StatusBadge, Empty, money, fmtDate } from '../../components/ui';

export default function ProviderOverview() {
  const { bookingTick } = useNotifications();
  const [jobs, setJobs] = useState(null);
  const [p, setP] = useState(null);
  useEffect(() => { api.get('/bookings/mine').then((r) => setJobs(r.data.bookings)); api.get('/providers/me/profile').then((r) => setP(r.data.provider)); }, [bookingTick]);
  if (!jobs || !p) return <Spinner />;

  const banner = {
    approved: [ShieldCheck, 'bg-emerald-50 text-emerald-700', 'You are verified. Customers can now book you!'],
    pending: [Clock, 'bg-amber-50 text-amber-700', p.documents.length ? 'Your documents are under admin review.' : 'Upload your verification documents to get approved.'],
    rejected: [ShieldAlert, 'bg-rose-50 text-rose-700', `Rejected. ${p.adminNote || ''} Please re-upload documents.`],
  }[p.status];
  const [BIcon, bcolor, btext] = banner;

  return (
    <>
      <PageHeader title="Provider dashboard" sub="Your jobs and earnings" />
      <div className={`mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 ${bcolor}`}>
        <p className="flex items-center gap-2 font-semibold"><BIcon className="h-5 w-5" /> {btext}</p>
        {p.status !== 'approved' && <Link to="/provider/profile" className="btn-primary btn-sm">Go to profile</Link>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Inbox} label="New requests" value={jobs.filter((j) => j.status === 'requested').length} tone="gold" />
        <StatCard icon={Hammer} label="Active jobs" value={jobs.filter((j) => ['accepted', 'on_the_way', 'in_progress'].includes(j.status)).length} tone="violet" />
        <StatCard icon={CheckCircle2} label="Completed" value={jobs.filter((j) => j.status === 'completed').length} tone="sky" />
        <StatCard icon={Banknote} label="Earnings (simulated)" value={money(p.earnings)} />
      </div>
      <h2 className="mb-3 mt-8 text-xl font-bold">Latest jobs</h2>
      {jobs.length === 0 ? <Empty emoji="📭" text="No jobs yet" /> : <div className="grid gap-3">{jobs.slice(0, 5).map((b) => (
        <div key={b._id} className="card flex flex-wrap items-center justify-between gap-3 p-4"><div><p className="font-bold">{b.serviceTitle}</p><p className="text-xs text-slate-500">{b.trackingNumber} · {b.customer?.name} · {fmtDate(b.scheduledDate)}</p></div><div className="flex items-center gap-3"><b>{money(b.price)}</b><StatusBadge status={b.status} /></div></div>
      ))}</div>}
    </>
  );
}
