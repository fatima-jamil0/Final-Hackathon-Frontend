import { Bell, Globe, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePrefs } from '../context/PrefsContext';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

export const homeFor = (role) => ({ customer: '/customer', provider: '/provider', admin: '/admin' }[role] || '/');

// Theme toggle, language toggle and notification bell (used in navbar + dashboards)
export default function Controls() {
  const { theme, toggleTheme, lang, toggleLang } = usePrefs();
  const { user } = useAuth();
  const { unread } = useNotifications();
  const btn = 'grid h-10 w-10 place-items-center rounded-xl border border-slate-200 transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800';
  return (
    <div className="flex items-center gap-2">
      <button onClick={toggleLang} className={`${btn} w-auto gap-1 px-3 text-xs font-bold`} title="Language"><Globe className="h-4 w-4" />{lang === 'en' ? 'اردو' : 'EN'}</button>
      <button onClick={toggleTheme} className={btn} title="Theme">{theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
      {user && (
        <Link to={`${homeFor(user.role)}/notifications`} className={`${btn} relative`} title="Notifications">
          <Bell className="h-4 w-4" />
          {unread > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">{unread > 9 ? '9+' : unread}</span>}
        </Link>
      )}
    </div>
  );
}
