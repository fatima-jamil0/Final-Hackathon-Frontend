import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Star, Receipt, ChevronDown, Wallet as WalletIcon, XCircle } from 'lucide-react';
import api, { errMsg } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { PageHeader, Spinner, StatusBadge, BookingTimeline, Empty, Modal, money, fmtDate } from '../../components/ui';
import ReceiptModal from '../../components/ReceiptModal';

export default function CustomerBookings() {
  const { refreshUser } = useAuth();
  const { bookingTick } = useNotifications();
  const [list, setList] = useState(null);
  const [open, setOpen] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [review, setReview] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const keys = useRef({}); // one Idempotency-Key per booking: retrying never double-charges

  const load = () => api.get('/bookings/mine').then((r) => setList(r.data.bookings));
  useEffect(() => { load(); }, [bookingTick]);

  const pay = async (b) => {
    keys.current[b._id] = keys.current[b._id] || crypto.randomUUID();
    try {
      const { data } = await api.post(`/wallet/pay/${b._id}`, {}, { headers: { 'Idempotency-Key': keys.current[b._id] } });
      toast.success(data.duplicate ? 'Already paid' : 'Payment successful (simulated)');
      await Promise.all([load(), refreshUser()]);
    } catch (e) { toast.error(errMsg(e)); }
  };
  const cancel = async (b) => {
    if (!confirm('Cancel this booking?')) return;
    try { await api.patch(`/bookings/${b._id}/status`, { status: 'cancelled', note: 'Cancelled by customer' }); toast.success('Booking cancelled'); await Promise.all([load(), refreshUser()]); } catch (e) { toast.error(errMsg(e)); }
  };
  const sendReview = async () => {
    try { await api.post('/reviews', { bookingId: review._id, rating, comment }); toast.success('Thanks for your review!'); setReview(null); setComment(''); load(); } catch (e) { toast.error(errMsg(e)); }
  };

  if (!list) return <Spinner />;
  return (
    <>
      <PageHeader title="My bookings" sub="Status updates appear here live" />
      {list.length === 0 ? <Empty emoji="🛎️" text="No bookings yet" /> : (
        <div className="space-y-4">
          {list.map((b) => (
            <div key={b._id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><p className="font-display text-sm font-bold text-brand-700 dark:text-brand-300">{b.trackingNumber}</p><p className="text-lg font-bold">{b.serviceTitle}</p><p className="text-sm text-slate-500">{b.provider?.user?.name} · {fmtDate(b.scheduledDate)}</p><p className="text-xs text-slate-400">{b.address}{b.area ? `, ${b.area}` : ''}</p></div>
                <div className="space-y-2 text-end"><p className="text-xl font-bold">{money(b.price)}</p><div className="flex justify-end gap-2"><StatusBadge status={b.status} /><StatusBadge status={b.paymentStatus} /></div></div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {b.paymentStatus === 'unpaid' && b.status !== 'cancelled' && <button onClick={() => pay(b)} className="btn-primary btn-sm"><WalletIcon className="h-4 w-4" /> Pay with wallet</button>}
                {b.payment && <button onClick={() => setReceipt(b.payment)} className="btn-ghost btn-sm"><Receipt className="h-4 w-4" /> Receipt</button>}
                {['requested', 'accepted'].includes(b.status) && <button onClick={() => cancel(b)} className="btn-ghost btn-sm text-rose-600"><XCircle className="h-4 w-4" /> Cancel</button>}
                {b.status === 'completed' && !b.reviewed && <button onClick={() => setReview(b)} className="btn-gold btn-sm"><Star className="h-4 w-4" /> Review</button>}
                <button onClick={() => setOpen(open === b._id ? null : b._id)} className="btn-ghost btn-sm ms-auto">Timeline <ChevronDown className={`h-4 w-4 transition ${open === b._id ? 'rotate-180' : ''}`} /></button>
              </div>
              {open === b._id && <div className="fade-up mt-5 border-t border-slate-100 pt-5 dark:border-slate-800"><BookingTimeline history={b.statusHistory} /></div>}
            </div>
          ))}
        </div>
      )}
      <ReceiptModal paymentId={receipt} onClose={() => setReceipt(null)} />
      <Modal open={!!review} onClose={() => setReview(null)} title="Rate this service">
        <div className="space-y-4">
          <div className="flex justify-center gap-2">{[1, 2, 3, 4, 5].map((n) => <button key={n} onClick={() => setRating(n)}><Star className={`h-9 w-9 transition hover:scale-110 ${n <= rating ? 'fill-gold-500 text-gold-500' : 'text-slate-300'}`} /></button>)}</div>
          <textarea className="input" rows="3" placeholder="Share your experience (optional)" value={comment} onChange={(e) => setComment(e.target.value)} />
          <button onClick={sendReview} className="btn-primary w-full">Submit review</button>
        </div>
      </Modal>
    </>
  );
}
