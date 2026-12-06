import { useEffect, useState } from 'react';
import { Printer } from 'lucide-react';
import api from '../services/api';
import { Modal, Spinner, money, fmtDate } from './ui';
import { usePrefs } from '../context/PrefsContext';

export default function ReceiptModal({ paymentId, onClose }) {
  const { t } = usePrefs();
  const [p, setP] = useState(null);
  useEffect(() => { if (paymentId) { setP(null); api.get(`/wallet/receipts/${paymentId}`).then((r) => setP(r.data.payment)); } }, [paymentId]);
  return (
    <Modal open={!!paymentId} onClose={onClose} title="Payment receipt">
      {!p ? <Spinner /> : (
        <div className="space-y-3 text-sm">
          <div className="rounded-xl bg-amber-50 p-3 text-center text-xs font-semibold text-amber-700">⚠️ {t('simulated')}</div>
          {[['Receipt no.', p.receiptNumber], ['Date', fmtDate(p.createdAt)], ['Customer', p.customer?.name], ['Booking', p.booking?.trackingNumber || '—'], ['Service', p.booking?.serviceTitle || p.note], ['Type', p.type]].map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800"><span className="text-slate-500">{k}</span><b className="capitalize">{v}</b></div>
          ))}
          <div className="flex justify-between text-lg"><span>Amount</span><b className="text-brand-700">{money(p.amount)}</b></div>
          <button className="btn-primary w-full" onClick={() => window.print()}><Printer className="h-4 w-4" /> Print</button>
        </div>
      )}
    </Modal>
  );
}
