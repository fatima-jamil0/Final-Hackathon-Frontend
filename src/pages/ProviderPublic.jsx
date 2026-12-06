import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BadgeCheck, MapPin } from 'lucide-react';
import api from '../services/api';
import ServiceCard from '../components/ServiceCard';
import { Spinner, Stars } from '../components/ui';

export default function ProviderPublic() {
  const { id } = useParams();
  const [d, setD] = useState(null);
  useEffect(() => { api.get(`/providers/${id}`).then((r) => setD(r.data)).catch(() => setD(false)); }, [id]);
  if (d === null) return <Spinner />;
  if (d === false) return <p className="py-20 text-center">Provider not found.</p>;
  const { provider: p, services, reviews } = d;
  return (
    <div className="container-x space-y-8 py-10">
      <div className="card flex flex-wrap items-center gap-6 p-6">
        <div className="grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-brand-500 to-brand-800 font-display text-4xl font-bold text-white">{p.user?.name?.[0]}</div>
        <div className="space-y-1"><h1 className="flex items-center gap-2 text-2xl font-bold">{p.user?.name}<BadgeCheck className="h-6 w-6 text-brand-600" /></h1>
          <p className="text-slate-500">{p.category?.icon} {p.category?.name} · {p.experienceYears} years experience</p>
          <p className="flex items-center gap-1 text-sm text-slate-500"><MapPin className="h-4 w-4" />{p.area ? `${p.area}, ` : ''}{p.city}</p><Stars value={p.ratingAvg} count={p.ratingCount} />
          {p.bio && <p className="max-w-2xl pt-2 text-sm">{p.bio}</p>}</div>
      </div>
      <section><h2 className="mb-4 text-xl font-bold">Services</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((s) => <ServiceCard key={s._id} s={{ ...s, provider: { ...p } }} />)}</div></section>
      <section><h2 className="mb-4 text-xl font-bold">Reviews</h2>{reviews.length === 0 ? <p className="text-slate-500">No reviews yet.</p> : <div className="grid gap-4 md:grid-cols-2">{reviews.map((r) => <div key={r._id} className="card p-4"><div className="flex justify-between text-sm"><b>{r.customer?.name}</b><Stars value={r.rating} /></div><p className="mt-1 text-sm text-slate-500">{r.comment}</p></div>)}</div>}</section>
    </div>
  );
}
