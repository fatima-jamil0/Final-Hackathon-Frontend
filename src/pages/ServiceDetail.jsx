import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { BadgeCheck, MapPin, Clock } from 'lucide-react';
import api, { errMsg } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { usePrefs } from '../context/PrefsContext';
import { Spinner, Stars, money } from '../components/ui';

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function ServiceDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { t } = usePrefs();
  const nav = useNavigate();
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => { api.get(`/services/${id}`).then((r) => setData(r.data)).catch(() => setData(false)); }, [id]);
  if (data === null) return <Spinner />;
  if (data === false) return <p className="py-20 text-center">Service not found.</p>;
  const { service: s, availability, reviews } = data;

  const book = async (form) => {
    setBusy(true);
    try {
      const { data } = await api.post('/bookings', { serviceId: s._id, ...form });
      toast.success(`Booked! Tracking number: ${data.booking.trackingNumber}`);
      nav('/customer/bookings');
    } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };

  return (
    <div className="container-x grid gap-8 py-10 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="card overflow-hidden">
          <div className="grid h-40 place-items-center bg-gradient-to-br from-brand-500 to-brand-800 text-7xl">{s.category?.icon}</div>
          <div className="space-y-3 p-6">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900 dark:text-brand-200">{s.category?.name}</span>
            <h1 className="text-3xl font-bold">{s.title}</h1>
            <p className="text-slate-600 dark:text-slate-300">{s.description}</p>
            <p className="flex items-center gap-1 text-sm text-slate-500"><MapPin className="h-4 w-4" />{s.area ? `${s.area}, ` : ''}{s.city}</p>
          </div>
        </div>

        <Link to={`/providers/${s.provider._id}`} className="card-hover flex items-center gap-4 p-5">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-xl font-bold text-white">{s.provider.user?.name?.[0]}</div>
          <div><p className="flex items-center gap-1 font-bold">{s.provider.user?.name} <BadgeCheck className="h-4 w-4 text-brand-600" /><span className="text-xs font-normal text-brand-600">{t('verified')}</span></p><Stars value={s.provider.ratingAvg} count={s.provider.ratingCount} /><p className="text-xs text-slate-500">{s.provider.experienceYears} years experience</p></div>
        </Link>

        {availability.length > 0 && (
          <div className="card p-5"><h3 className="mb-3 flex items-center gap-2 font-bold"><Clock className="h-5 w-5 text-brand-600" /> Availability</h3>
            <div className="flex flex-wrap gap-2">{availability.map((a) => <span key={a._id} className={`rounded-xl px-3 py-1.5 text-xs ${a.isAvailable ? 'bg-brand-50 text-brand-800 dark:bg-brand-900 dark:text-brand-200' : 'bg-slate-100 text-slate-400 line-through dark:bg-slate-800'}`}>{days[a.dayOfWeek]} {a.startTime}–{a.endTime}</span>)}</div></div>
        )}

        <div className="card p-5"><h3 className="mb-3 font-bold">Reviews</h3>
          {reviews.length === 0 ? <p className="text-sm text-slate-500">No reviews yet.</p> : reviews.map((r) => (
            <div key={r._id} className="border-b border-slate-100 py-3 last:border-0 dark:border-slate-800"><div className="flex justify-between text-sm"><b>{r.customer?.name}</b><Stars value={r.rating} /></div><p className="text-sm text-slate-500">{r.comment}</p></div>
          ))}
        </div>
      </div>

      {/* Booking form */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card p-6">
          <p className="text-sm text-slate-500">{t('price')}</p>
          <p className="font-display text-3xl font-extrabold text-brand-700 dark:text-brand-300">{money(s.price)}</p>
          {!user ? <Link to="/login" state={{ from: `/services/${id}` }} className="btn-primary mt-5 w-full">{t('login')} to book</Link>
            : user.role !== 'customer' ? <p className="mt-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-700">Only customers can book services.</p> : (
            <form onSubmit={handleSubmit(book)} className="mt-5 space-y-3">
              <div><label className="label">Date & time</label><input type="datetime-local" className="input" {...register('scheduledDate', { required: 'Choose date & time' })} />{errors.scheduledDate && <p className="mt-1 text-xs text-rose-600">{errors.scheduledDate.message}</p>}</div>
              <div><label className="label">Address</label><input className="input" placeholder="House, street" {...register('address', { required: 'Address is required', minLength: { value: 8, message: 'Please enter a fuller address' } })} />{errors.address && <p className="mt-1 text-xs text-rose-600">{errors.address.message}</p>}</div>
              <div className="grid grid-cols-2 gap-3"><div><label className="label">Area</label><input className="input" {...register('area')} /></div><div><label className="label">City</label><input className="input" defaultValue={user.city} {...register('city')} /></div></div>
              <div><label className="label">Notes (optional)</label><textarea rows="2" className="input" {...register('notes')} /></div>
              <button disabled={busy} className="btn-primary w-full">{busy ? 'Booking…' : t('book_now')}</button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
