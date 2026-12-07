import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, ShieldCheck, Wallet, Zap, HeartHandshake, BadgeCheck, ListChecks, CalendarCheck, Sparkles, Quote } from 'lucide-react';
import api from '../services/api';
import { usePrefs } from '../context/PrefsContext';
import { Stars, Spinner } from '../components/ui';

const steps = [[Search, 'Find a service', 'Search by category and city'], [CalendarCheck, 'Book a time', 'Pick a date and share your address'], [Wallet, 'Pay with wallet', 'Simple and simulated for the demo'], [Sparkles, 'Track & review', 'Follow live status, then rate the work']];
const why = [[ShieldCheck, 'Verified providers', 'Every provider is checked by our admin team.'], [Zap, 'Live tracking', 'See status changes in real time.'], [Wallet, 'Sahulat Wallet', 'Pay in one tap and get a receipt.'], [HeartHandshake, 'Honest reviews', 'Only real, completed bookings can be reviewed.']];
const reviews = [['Ayesha R.', 'Karachi', 'AC was fixed the same evening. Live tracking was really helpful!'], ['Hamza S.', 'Lahore', 'Booking a plumber took two minutes. Simple and trustworthy.'], ['Fatima K.', 'Islamabad', 'Loved the verified badge. I felt safe letting them in.']];

export default function Home() {
  const { t, lang } = usePrefs();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const [cats, setCats] = useState(null);
  const [providers, setProviders] = useState(null);

  useEffect(() => {
    api.get('/services/categories').then((r) => setCats(r.data.categories)).catch(() => setCats([]));
    api.get('/providers/featured').then((r) => setProviders(r.data.providers)).catch(() => setProviders([]));
  }, []);

  const go = (e) => { e.preventDefault(); nav(`/services?search=${encodeURIComponent(q)}&city=${encodeURIComponent(city)}`); };

  return (
    <>
      {/* HERO */}
      <section className="pattern relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 text-white">
        <div className="float absolute -right-20 -top-20 h-80 w-80 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="float absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" style={{ animationDelay: '2s' }} />
        <div className="container-x relative grid items-center gap-10 py-20 lg:grid-cols-2 lg:py-28">
          <div className="fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 text-black dark:text-white px-4 py-1.5 text-sm backdrop-blur"><BadgeCheck className="h-4 w-4 text-gold-400" /> Trusted across Pakistan</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-black sm:text-5xl lg:text-6xl dark:text-white">{t('hero_title')}</h1>
            <p className="mt-5 max-w-xl text-lg text-green-800 text-brand-100">{t('hero_sub')}</p>
            <form onSubmit={go} className="mt-8 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl sm:flex-row">
              <div className="flex flex-1 items-center gap-2 px-3"><Search className="h-5 w-5 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search_placeholder')} className="w-full bg-transparent py-3 text-slate-800 outline-none" /></div>
              <div className="flex items-center gap-2 border-slate-200 px-3 sm:border-s"><MapPin className="h-5 w-5 text-slate-400" /><input value={city} onChange={(e) => setCity(e.target.value)} placeholder={t('city')} className="w-full bg-transparent py-3 text-slate-800 outline-none sm:w-32" /></div>
              <button className="btn-gold py-3">{t('search')}</button>
            </form>
          </div>
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-3 gap-4">
              {['🔧', '⚡', '❄️', '🩺', '📚', '🧹'].map((e, i) => (
                <div key={e} className="float grid h-28 place-items-center rounded-3xl bg-white/15 text-5xl shadow-xl backdrop-blur" style={{ animationDelay: `${i * 0.5}s` }}>{e}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">{t('categories')}</h2>
        {!cats ? <Spinner /> : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {cats.map((c) => (
              <Link key={c._id} to={`/services?category=${c._id}`} className="card-hover group grid place-items-center gap-3 p-6 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-3xl transition group-hover:scale-110 group-hover:bg-brand-100 dark:bg-brand-900">{c.icon}</span>
                <span className="font-semibold">{lang === 'ur' && c.nameUr ? c.nameUr : c.name}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* FEATURED PROVIDERS */}
      <section className="bg-brand-50/60 py-16 dark:bg-slate-900/40">
        <div className="container-x">
          <h2 className="mb-8 text-center text-3xl font-bold">{t('featured')}</h2>
          {!providers ? <Spinner /> : providers.length === 0 ? <p className="text-center text-slate-500">No verified providers yet. Run the seed script to add demo data.</p> : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {providers.map((p) => (
                <Link key={p._id} to={`/providers/${p._id}`} className="card-hover flex items-center gap-4 p-5">
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 font-display text-2xl font-bold text-white">{p.user?.name?.[0]}</div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 truncate font-bold">{p.user?.name}<BadgeCheck className="h-4 w-4 shrink-0 text-brand-600" /></p>
                    <p className="text-sm text-slate-500">{p.category?.icon} {p.category?.name} · {p.area || p.city}</p>
                    <Stars value={p.ratingAvg} count={p.ratingCount} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container-x py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">{t('how_title')}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([Icon, title, sub], i) => (
            <div key={title} className="card-hover relative p-6 text-center">
              <span className="absolute -top-3 start-6 rounded-full bg-gold-500 px-3 py-0.5 text-xs font-bold text-slate-900">Step {i + 1}</span>
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-200"><Icon className="h-7 w-7" /></div>
              <h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-slate-500">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="bg-gradient-to-br from-brand-800 to-brand-900 py-16 text-white">
        <div className="container-x">
          <h2 className="mb-10 text-center text-3xl font-bold">{t('why_title')}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(([Icon, title, sub]) => (
              <div key={title} className="rounded-2xl bg-white/10 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15">
                <Icon className="mb-3 h-8 w-8 text-gold-400" /><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-brand-100">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-x py-16">
        <h2 className="mb-2 text-center text-3xl font-bold">{t('testimonials')}</h2>
        <p className="mb-8 text-center text-xs text-slate-400">Sample testimonials for demo purposes</p>
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map(([n, c, text]) => (
            <div key={n} className="card-hover p-6"><Quote className="mb-3 h-7 w-7 text-gold-500" /><p className="text-slate-600 dark:text-slate-300">{text}</p><p className="mt-4 font-bold">{n} <span className="font-normal text-slate-400">· {c}</span></p></div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x">
        <div className="pattern relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-700 to-brand-500 p-10 text-center text-white sm:p-14">
          <h2 className="text-3xl text-black dark:text-white font-bold sm:text-4xl">{t('cta_title')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-green-800 text-brand-100">{t('cta_sub')}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><Link to="/register" className="btn-gold">{t('register')}</Link><Link to="/services" className="btn bg-white/15 text-white hover:bg-white/25">{t('nav_services')}</Link></div>
        </div>
      </section>
    </>
  );
}
