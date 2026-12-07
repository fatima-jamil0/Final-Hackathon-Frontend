import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Receipt } from 'lucide-react';
import api, { errMsg } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { usePrefs } from '../../context/PrefsContext';
import { PageHeader, Spinner, money, fmtDate } from '../../components/ui';
import ReceiptModal from '../../components/ReceiptModal';

export default function CustomerWallet() {
  const { refreshUser } = useAuth();
  const { t } = usePrefs();
  const [d, setD] = useState(null);
  const [amount, setAmount] = useState(1000);
  const [receipt, setReceipt] = useState(null);
  const load = () => api.get('/wallet').then((r) => setD(r.data));
  useEffect(() => { load(); }, []);

  const topup = async () => {
    try { await api.post('/wallet/topup', { amount }, { headers: { 'Idempotency-Key': crypto.randomUUID() } }); toast.success('Wallet topped up (simulated)'); await Promise.all([load(), refreshUser()]); } catch (e) { toast.error(errMsg(e)); }
  };
  if (!d) return <Spinner />;
  const sign = (p) => (p.type === 'booking' ? '-' : '+');
  return (
    <>
      <PageHeader title="Sahulat Wallet" sub={t('simulated')} />
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="pattern rounded-3xl bg-gradient-to-br from-brand-800 to-brand-500 p-7 text-black dark:text-white shadow-xl lg:col-span-2">
          <p className="text-sm text-green-800 text-brand-100">Available balance</p><p className="mt-2 font-display text-5xl font-extrabold">{money(d.balance)}</p><p className="mt-6 text-green-800 text-xs text-brand-200">⚠️ Simulated wallet. No real money is used.</p>
        </div>
        <div className="card space-y-3 p-5"><p className="font-bold">Add money (simulated)</p>
          <div className="flex flex-wrap gap-2">{[500, 1000, 2000, 5000].map((a) => <button key={a} onClick={() => setAmount(a)} className={`btn-sm rounded-lg border px-3 py-1.5 text-xs font-semibold ${amount === a ? 'border-brand-600 bg-brand-50 text-brand-700 dark:bg-brand-900' : 'border-slate-200 dark:border-slate-700'}`}>{a}</button>)}</div>
          <input type="number" className="input" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
          <button onClick={topup} className="btn-primary w-full"><Plus className="h-4 w-4" /> Top up</button></div>
      </div>
      <h2 className="mb-3 mt-8 text-xl font-bold">Transactions</h2>
      <div className="card divide-y divide-slate-100 dark:divide-slate-800">
        {d.payments.length === 0 && <p className="p-6 text-center text-slate-500">No transactions yet</p>}
        {d.payments.map((p) => (
          <div key={p._id} className="flex items-center justify-between gap-3 p-4">
            <div><p className="font-semibold capitalize">{p.type}{p.booking ? ` · ${p.booking.trackingNumber}` : ''}</p><p className="text-xs text-slate-500">{fmtDate(p.createdAt)} · {p.receiptNumber}</p></div>
            <div className="flex items-center gap-3"><b className={sign(p) === '-' ? 'text-rose-600' : 'text-emerald-600'}>{sign(p)}{money(p.amount)}</b><button onClick={() => setReceipt(p._id)} className="btn-ghost btn-sm"><Receipt className="h-4 w-4" /></button></div>
          </div>
        ))}
      </div>
      <ReceiptModal paymentId={receipt} onClose={() => setReceipt(null)} />
    </>
  );
}
