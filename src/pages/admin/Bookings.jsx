import { useEffect, useState } from 'react';
import api from '../../services/api';
import { PageHeader, Spinner, StatusBadge, Empty, money, fmtDate } from '../../components/ui';

export default function AdminBookings() {
  const [list, setList] = useState(null);
  const [cats, setCats] = useState([]);
  const [f, setF] = useState({ status: '', category: '', area: '', search: '' });
  useEffect(() => { api.get('/admin/categories').then((r) => setCats(r.data.categories)); }, []);
  useEffect(() => { setList(null); const t = setTimeout(() => api.get('/admin/bookings', { params: f }).then((r) => setList(r.data.bookings)), 250); return () => clearTimeout(t); }, [f]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <>
      <PageHeader title="All bookings" />
      <div className="card mb-5 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input className="input" placeholder="Tracking no." value={f.search} onChange={set('search')} />
        <select className="input" value={f.status} onChange={set('status')}><option value="">All statuses</option>{['requested', 'accepted', 'on_the_way', 'in_progress', 'completed', 'cancelled'].map((s) => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}</select>
        <select className="input" value={f.category} onChange={set('category')}><option value="">All categories</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>
        <input className="input" placeholder="Area" value={f.area} onChange={set('area')} />
      </div>
      {!list ? <Spinner /> : list.length === 0 ? <Empty emoji="📋" text="No bookings match" /> : (
        <div className="card overflow-x-auto"><table className="w-full min-w-[720px] text-sm">
          <thead className="bg-slate-50 text-start text-xs uppercase text-slate-500 dark:bg-slate-800"><tr>{['Tracking', 'Service', 'Customer', 'Provider', 'Area', 'Date', 'Price', 'Status'].map((h) => <th key={h} className="p-3 text-start">{h}</th>)}</tr></thead>
          <tbody>{list.map((b) => <tr key={b._id} className="border-t border-slate-100 dark:border-slate-800"><td className="p-3 font-semibold">{b.trackingNumber}</td><td className="p-3">{b.category?.icon} {b.serviceTitle}</td><td className="p-3">{b.customer?.name}</td><td className="p-3">{b.provider?.user?.name}</td><td className="p-3">{b.area || '—'}</td><td className="p-3">{fmtDate(b.createdAt)}</td><td className="p-3">{money(b.price)}</td><td className="p-3"><StatusBadge status={b.status} /></td></tr>)}</tbody>
        </table></div>
      )}
    </>
  );
}
