import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import api from '../services/api';
import ServiceCard from '../components/ServiceCard';
import { Spinner, Empty } from '../components/ui';
import { usePrefs } from '../context/PrefsContext';

export default function Services() {
  const { t, lang } = usePrefs();
  const [params, setParams] = useSearchParams();
  const [cats, setCats] = useState([]);
  const [services, setServices] = useState(null);
  const search = params.get('search') || '';
  const city = params.get('city') || '';
  const category = params.get('category') || '';

  const setP = (k, v) => { const p = new URLSearchParams(params); v ? p.set(k, v) : p.delete(k); setParams(p, { replace: true }); };

  useEffect(() => { api.get('/services/categories').then((r) => setCats(r.data.categories)); }, []);
  useEffect(() => {
    setServices(null);
    const timer = setTimeout(() => api.get('/services', { params: { search, city, category } }).then((r) => setServices(r.data.services)).catch(() => setServices([])), 300);
    return () => clearTimeout(timer);
  }, [search, city, category]);

  return (
    <div className="container-x py-10">
      <h1 className="text-3xl font-bold">{t('nav_services')}</h1>
      <div className="card mt-6 grid gap-3 p-4 sm:grid-cols-3">
        <div className="relative"><Search className="absolute start-3 top-3 h-4 w-4 text-slate-400" /><input className="input ps-10" placeholder={t('search_placeholder')} value={search} onChange={(e) => setP('search', e.target.value)} /></div>
        <div className="relative"><MapPin className="absolute start-3 top-3 h-4 w-4 text-slate-400" /><input className="input ps-10" placeholder={t('city')} value={city} onChange={(e) => setP('city', e.target.value)} /></div>
        <select className="input" value={category} onChange={(e) => setP('category', e.target.value)}>
          <option value="">All categories</option>
          {cats.map((c) => <option key={c._id} value={c._id}>{c.icon} {lang === 'ur' && c.nameUr ? c.nameUr : c.name}</option>)}
        </select>
      </div>
      <div className="mt-8">
        {!services ? <Spinner /> : services.length === 0 ? <Empty emoji="🔍" text="No services found. Try different filters." /> : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{services.map((s) => <ServiceCard key={s._id} s={s} />)}</div>
        )}
      </div>
    </div>
  );
}
