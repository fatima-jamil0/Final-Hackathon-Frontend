import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePrefs } from '../context/PrefsContext';
import { errMsg } from '../services/api';
import { homeFor } from '../components/Controls';

export default function Login() {
  const { login } = useAuth();
  const { t } = usePrefs();
  const nav = useNavigate();
  const from = useLocation().state?.from;
  const [busy, setBusy] = useState(false);
  const { register, handleSubmit, setValue } = useForm();

  const submit = async (f) => {
    setBusy(true);
    try { const u = await login(f); toast.success(`Welcome back, ${u.name}!`); nav(from || homeFor(u.role), { replace: true }); }
    catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };
  const demo = (email, pw) => { setValue('email', email); setValue('password', pw); };

  return (
    <div className="grid min-h-[80vh] place-items-center px-4 py-10">
      <div className="card fade-up w-full max-w-md p-8">
        <h1 className="text-center text-3xl font-bold">{t('login')}</h1>
        <form onSubmit={handleSubmit(submit)} className="mt-6 space-y-4">
          <div className="relative"><Mail className="absolute start-3 top-3 h-4 w-4 text-slate-400" /><input type="email" required placeholder="Email" className="input ps-10" {...register('email')} /></div>
          <div className="relative"><Lock className="absolute start-3 top-3 h-4 w-4 text-slate-400" /><input type="password" required placeholder="Password" className="input ps-10" {...register('password')} /></div>
          <button disabled={busy} className="btn-primary w-full">{busy ? 'Please wait…' : t('login')}</button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">New here? <Link to="/register" className="font-semibold text-brand-600">{t('register')}</Link></p>
        <div className="mt-6 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800">
          <p className="mb-2 font-semibold">Demo accounts (after running seed):</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-ghost btn-sm" onClick={() => demo('ali@sahulat.pk', 'Customer@123')}>Customer</button>
            <button type="button" className="btn-ghost btn-sm" onClick={() => demo('usman@sahulat.pk', 'Provider@123')}>Provider</button>
            <button type="button" className="btn-ghost btn-sm" onClick={() => demo('admin@sahulat.pk', 'Admin@123')}>Admin</button>
          </div>
        </div>
      </div>
    </div>
  );
}
