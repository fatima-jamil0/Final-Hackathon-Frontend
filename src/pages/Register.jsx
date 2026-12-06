import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { User, Briefcase, ShieldCheck } from 'lucide-react';
import api, { errMsg } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { usePrefs } from '../context/PrefsContext';
import { homeFor } from '../components/Controls';

const roles = [['customer', User, 'Customer'], ['provider', Briefcase, 'Provider'], ['admin', ShieldCheck, 'Admin']];

export default function Register() {
  const { register: signup } = useAuth();
  const { t } = usePrefs();
  const nav = useNavigate();
  const [role, setRole] = useState('customer');
  const [cats, setCats] = useState([]);
  const [busy, setBusy] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
  useEffect(() => { api.get('/services/categories').then((r) => setCats(r.data.categories)); }, []);

  const submit = async (f) => {
    setBusy(true);
    try {
      const u = await signup({ ...f, role });
      toast.success(role === 'provider' ? 'Account created! Upload documents in your profile to get verified.' : 'Account created!');
      nav(role === 'provider' ? '/provider/profile' : homeFor(u.role), { replace: true });
    } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };
  const Err = ({ n }) => errors[n] ? <p className="mt-1 text-xs text-rose-600">{errors[n].message}</p> : null;

  return (
    <div className="grid min-h-[80vh] place-items-center px-4 py-10">
      <div className="card fade-up w-full max-w-lg p-8">
        <h1 className="text-center text-3xl font-bold">{t('register')}</h1>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {roles.map(([r, Icon, label]) => (
            <button key={r} type="button" onClick={() => setRole(r)} className={`flex flex-col items-center gap-1 rounded-xl border-2 p-3 text-sm font-semibold transition ${role === r ? 'border-brand-600 bg-brand-50 text-brand-700 dark:bg-brand-900 dark:text-brand-200' : 'border-slate-200 dark:border-slate-700'}`}><Icon className="h-5 w-5" />{label}</button>
          ))}
        </div>
        <form onSubmit={handleSubmit(submit)} className="mt-5 space-y-3">
          <div><input className="input" placeholder="Full name" {...register('name', { required: 'Name is required' })} /><Err n="name" /></div>
          <div><input type="email" className="input" placeholder="Email" {...register('email', { required: 'Email is required' })} /><Err n="email" /></div>
          <div className="grid grid-cols-2 gap-3"><input className="input" placeholder="Phone" {...register('phone')} /><input className="input" placeholder="City" defaultValue="Karachi" {...register('city')} /></div>
          <div><input type="password" className="input" placeholder="Password (min 6)" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })} /><Err n="password" /></div>

          {role === 'provider' && (
            <div className="space-y-3 rounded-xl bg-brand-50 p-4 dark:bg-brand-900/40">
              <select className="input" {...register('category', { required: 'Choose your category' })}><option value="">Your service category</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.icon} {c.name}</option>)}</select><Err n="category" />
              <div className="grid grid-cols-2 gap-3"><input className="input" placeholder="Area" {...register('area')} /><input type="number" min="0" className="input" placeholder="Years of experience" {...register('experienceYears')} /></div>
              <textarea rows="2" className="input" placeholder="Short bio" {...register('bio')} />
            </div>
          )}
          {role === 'admin' && <div><input className="input" placeholder="Admin invite code" {...register('inviteCode', { required: 'Invite code is required' })} /><Err n="inviteCode" /></div>}
          <button disabled={busy} className="btn-primary w-full">{busy ? 'Creating…' : t('register')}</button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-semibold text-brand-600">{t('login')}</Link></p>
      </div>
    </div>
  );
}
