import { Link } from 'react-router-dom';
import { BadgeCheck, MapPin } from 'lucide-react';
import { Stars, money } from './ui';
import { usePrefs } from '../context/PrefsContext';

export default function ServiceCard({ s }) {
  const { t, lang } = usePrefs();
  return (
    <Link to={`/services/${s._id}`} className="card-hover group flex flex-col overflow-hidden">
      <div className="grid h-28 place-items-center bg-gradient-to-br from-brand-100 to-brand-200 text-5xl transition group-hover:scale-105 dark:from-brand-900 dark:to-brand-800">{s.category?.icon}</div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="w-fit rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-900 dark:text-brand-200">{lang === 'ur' && s.category?.nameUr ? s.category.nameUr : s.category?.name}</span>
        <h3 className="font-bold leading-snug">{s.title}</h3>
        <p className="line-clamp-2 text-sm text-slate-500">{s.description}</p>
        <div className="mt-auto flex items-center justify-between pt-3 text-sm">
          <span className="flex items-center gap-1 text-slate-500"><BadgeCheck className="h-4 w-4 text-brand-600" />{s.provider?.user?.name}</span>
          <Stars value={s.provider?.ratingAvg} />
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3.5 w-3.5" />{s.area || s.city}</span>
          <span className="font-display font-bold text-brand-700 dark:text-brand-300">{money(s.price)}</span>
        </div>
      </div>
    </Link>
  );
}
