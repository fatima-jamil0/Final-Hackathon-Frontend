import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePrefs } from '../context/PrefsContext';
import Controls, { homeFor } from './Controls';

export const Logo = ({ light }) => (
  <Link to="/" className="flex items-center gap-2 font-display text-xl font-extrabold">
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-lg text-white shadow-lg">🤝</span>
    <span className={light ? 'text-white' : 'text-brand-800 dark:text-brand-300'}>Sahulat</span>
  </Link>
);

export default function Navbar() {
  const { user, logout } = useAuth();
  const { t } = usePrefs();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const link = ({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-200' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/80">
      <div className="container-x flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={link}>{t('nav_home')}</NavLink>
          <NavLink to="/services" className={link}>{t('nav_services')}</NavLink>
          {user?.role === 'customer' && <NavLink to="/track" className={link}>{t('track')}</NavLink>}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Controls />
          {user ? (
            <>
              <Link to={homeFor(user.role)} className="btn-primary"><LayoutDashboard className="h-4 w-4" />{t('dashboard')}</Link>
              <button onClick={() => { logout(); nav('/'); }} className="btn-ghost" title={t('logout')}><LogOut className="h-4 w-4" /></button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">{t('login')}</Link>
              <Link to="/register" className="btn-primary">{t('register')}</Link>
            </>
          )}
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="fade-up space-y-3 border-t border-slate-200 p-4 dark:border-slate-800 md:hidden" onClick={() => setOpen(false)}>
          <div className="flex flex-col gap-1">
            <NavLink to="/" end className={link}>{t('nav_home')}</NavLink>
            <NavLink to="/services" className={link}>{t('nav_services')}</NavLink>
            {user?.role === 'customer' && <NavLink to="/track" className={link}>{t('track')}</NavLink>}
          </div>
          <Controls />
          {user ? (
            <div className="flex gap-2"><Link to={homeFor(user.role)} className="btn-primary flex-1">{t('dashboard')}</Link><button onClick={() => { logout(); nav('/'); }} className="btn-ghost">{t('logout')}</button></div>
          ) : (
            <div className="flex gap-2"><Link to="/login" className="btn-ghost flex-1">{t('login')}</Link><Link to="/register" className="btn-primary flex-1">{t('register')}</Link></div>
          )}
        </div>
      )}
    </header>
  );
}
