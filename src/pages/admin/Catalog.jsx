import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Trash2, Power } from 'lucide-react';
import api, { errMsg } from '../../services/api';
import { PageHeader, Spinner, money } from '../../components/ui';

export default function AdminCatalog() {
  const [cats, setCats] = useState(null);
  const [services, setServices] = useState(null);
  const { register, handleSubmit, reset } = useForm();
  const load = () => { api.get('/admin/categories').then((r) => setCats(r.data.categories)); api.get('/admin/services').then((r) => setServices(r.data.services)); };
  useEffect(load, []);

  const add = async (f) => { try { await api.post('/admin/categories', f); toast.success('Category added'); reset(); load(); } catch (e) { toast.error(errMsg(e)); } };
  const toggleCat = async (c) => { await api.put(`/admin/categories/${c._id}`, { isActive: !c.isActive }); load(); };
  const delCat = async (c) => { if (!confirm(`Delete ${c.name}?`)) return; try { await api.delete(`/admin/categories/${c._id}`); load(); } catch (e) { toast.error(errMsg(e)); } };
  const toggleSvc = async (s) => { await api.patch(`/admin/services/${s._id}/toggle`); load(); };

  if (!cats || !services) return <Spinner />;
  return (
    <>
      <PageHeader title="Categories & services" />
      <form onSubmit={handleSubmit(add)} className="card mb-6 grid gap-3 p-4 sm:grid-cols-5">
        <input className="input" placeholder="Name" required {...register('name')} /><input className="input" placeholder="اردو نام" {...register('nameUr')} /><input className="input" placeholder="Emoji icon" {...register('icon')} />
        <button className="btn-primary sm:col-span-2"><Plus className="h-4 w-4" /> Add category</button>
      </form>
      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{cats.map((c) => (
        <div key={c._id} className={`card flex items-center justify-between p-4 ${!c.isActive && 'opacity-50'}`}><span className="font-semibold">{c.icon} {c.name}</span><span className="flex gap-1"><button onClick={() => toggleCat(c)} className="rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"><Power className="h-4 w-4" /></button><button onClick={() => delCat(c)} className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button></span></div>
      ))}</div>
      <h2 className="mb-3 text-xl font-bold">All services</h2>
      <div className="card overflow-x-auto"><table className="w-full min-w-[620px] text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800"><tr>{['Service', 'Category', 'Provider', 'Price', 'Active'].map((h) => <th key={h} className="p-3 text-start">{h}</th>)}</tr></thead>
        <tbody>{services.map((s) => <tr key={s._id} className="border-t border-slate-100 dark:border-slate-800"><td className="p-3 font-semibold">{s.title}</td><td className="p-3">{s.category?.icon} {s.category?.name}</td><td className="p-3">{s.provider?.user?.name}</td><td className="p-3">{money(s.price)}</td><td className="p-3"><button onClick={() => toggleSvc(s)} className={`btn-sm rounded-lg border px-3 py-1 text-xs font-semibold ${s.isActive ? 'border-emerald-200 text-emerald-600' : 'border-slate-300 text-slate-500'}`}>{s.isActive ? 'Active' : 'Disabled'}</button></td></tr>)}</tbody>
      </table></div>
    </>
  );
}
