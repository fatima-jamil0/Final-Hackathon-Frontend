import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Briefcase, Wallet, Bell, LayoutDashboard, ListChecks, Wrench, UserCog, Users, UserCheck, Layers, ClipboardList, LogOut, Menu, X, Home } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePrefs } from '../context/PrefsContext';
import Controls from '../components/Controls';
import { Logo } from '../components/Navbar';

const menus = {
  customer: [['', 'overview', LayoutDashboard], ['bookings', 'my_bookings', ClipboardList], ['wallet', 'wallet', Wallet], ['notifications', 'notifications', Bell]],
  provider: [['', 'overview', LayoutDashboard], ['jobs', 'jobs', Briefcase], ['services', 'my_services', Wrench], ['profile', 'profile', UserCog], ['notifications', 'notifications', Bell]],
  admin: [['', 'overview', LayoutDashboard], ['providers', 'providers', UserCheck], ['bookings', 'bookings', ListChecks], ['users', 'users', Users], ['catalog', 'catalog', Layers], ['notifications', 'notifications', Bell]],
};

export default function DashboardLayout({ role }) {
  const { user, logout } = useAuth();
  const { t } = usePrefs();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const base = `/${role}`;

  const Side = () => (
    <div className="flex h-full flex-col gap-1 p-4">
      <div className="mb-4 px-2"><Logo /></div>
      {menus[role].map(([path, label, Icon]) => (
        <NavLink key={path} to={path ? `${base}/${path}` : base} end={!path} onClick={() => setOpen(false)}
          className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/30' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
          <Icon className="h-5 w-5" />{t(label)}
        </NavLink>
      ))}
      <div className="mt-auto space-y-1 border-t border-slate-200 pt-4 dark:border-slate-800">
        <NavLink to="/" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"><Home className="h-5 w-5" />{t('nav_home')}</NavLink>
        <button onClick={() => { logout(); nav('/'); }} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950"><LogOut className="h-5 w-5" />{t('logout')}</button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:block"><Side /></aside>
      {open && <div className="fixed inset-0 z-50 bg-black/50 lg:hidden" onClick={() => setOpen(false)}><aside className="h-full w-64 bg-white dark:bg-slate-900" onClick={(e) => e.stopPropagation()}><Side /></aside></div>}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/80 sm:px-6">
          <button className="lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          <p className="hidden text-sm text-slate-500 lg:block">👋 <b className="text-slate-800 dark:text-slate-100">{user?.name}</b> · <span className="capitalize">{role}</span></p>
          <Controls />
        </header>
        <main className="fade-up p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
