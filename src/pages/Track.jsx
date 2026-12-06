import { useState } from 'react';
import { Search } from 'lucide-react';
import api, { errMsg } from '../services/api';
import { BookingTimeline, StatusBadge, money } from '../components/ui';

export default function Track() {
  const [no, setNo] = useState('');
  const [b, setB] = useState(null);
  const [err, setErr] = useState('');
  const find = async (e) => {
    e.preventDefault(); setErr(''); setB(null);
    try { setB((await api.get(`/bookings/track/${no.trim()}`)).data.booking); } catch (x) { setErr(errMsg(x)); }
  };
  return (
    <div className="container-x max-w-2xl py-12">
      <h1 className="text-3xl font-bold">Track your booking</h1>
      <form onSubmit={find} className="mt-5 flex gap-2"><input className="input" placeholder="e.g. SH-2026-0001" value={no} onChange={(e) => setNo(e.target.value)} required /><button className="btn-primary"><Search className="h-4 w-4" /></button></form>
      {err && <p className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{err}</p>}
      {b && (
        <div className="card fade-up mt-6 space-y-4 p-6">
          <div className="flex items-center justify-between"><div><p className="font-display text-xl font-bold">{b.trackingNumber}</p><p className="text-sm text-slate-500">{b.serviceTitle} · {money(b.price)}</p></div><StatusBadge status={b.status} /></div>
          <BookingTimeline history={b.statusHistory} />
        </div>
      )}
    </div>
  );
}
