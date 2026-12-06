import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Trash2, Power } from 'lucide-react';
import api, { errMsg } from '../../services/api';
import { PageHeader, Spinner, Empty, Modal, money } from '../../components/ui';

export default function ProviderServices() {
  const [list, setList] = useState(null);
  const [cats, setCats] = useState([]);
  const [verified, setVerified] = useState(false);
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const load = () => api.get('/services/mine').then((r) => setList(r.data.services));
  useEffect(() => { load(); api.get('/services/categories').then((r) => setCats(r.data.categories)); api.get('/providers/me/profile').then((r) => setVerified(r.data.provider.isVerified)); }, []);

  const add = async (f) => {
    try { await api.post('/services', f); toast.success('Service added'); setOpen(false); reset(); load(); } catch (e) { toast.error(errMsg(e)); }
  };
  const toggle = async (s) => { await api.put(`/services/${s._id}`, { isActive: !s.isActive }); load(); };
  const remove = async (s) => { if (confirm('Delete this service?')) { await api.delete(`/services/${s._id}`); toast.success('Deleted'); load(); } };
  const price = async (s) => { const v = prompt('New price (Rs)', s.price); if (v && Number(v) > 0) { try { await api.put(`/services/${s._id}`, { price: Number(v) }); load(); } catch (e) { toast.error(errMsg(e)); } } };

  if (!list) return <Spinner />;
  return (
    <>
      <PageHeader title="My services" sub="Services customers can book"><button disabled={!verified} onClick={() => setOpen(true)} className="btn-primary"><Plus className="h-4 w-4" /> Add service</button></PageHeader>
      {!verified && <p className="mb-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-700">You can add services after the admin verifies your documents.</p>}
      {list.length === 0 ? <Empty emoji="🧰" text="No services yet" /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{list.map((s) => (
          <div key={s._id} className={`card p-5 ${!s.isActive && 'opacity-60'}`}>
            <p className="text-2xl">{s.category?.icon}</p><h3 className="mt-1 font-bold">{s.title}</h3><p className="mt-1 line-clamp-2 text-sm text-slate-500">{s.description}</p>
            <button onClick={() => price(s)} className="mt-3 font-display text-xl font-bold text-brand-700 hover:underline dark:text-brand-300" title="Click to change price">{money(s.price)}</button>
            <div className="mt-3 flex gap-2"><button onClick={() => toggle(s)} className="btn-ghost btn-sm"><Power className="h-4 w-4" />{s.isActive ? 'Disable' : 'Enable'}</button><button onClick={() => remove(s)} className="btn-ghost btn-sm text-rose-600"><Trash2 className="h-4 w-4" /></button></div>
          </div>
        ))}</div>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="Add a service">
        <form onSubmit={handleSubmit(add)} className="space-y-3">
          <input className="input" placeholder="Title" required {...register('title')} />
          <textarea className="input" rows="3" placeholder="Description" required {...register('description')} />
          <div className="grid grid-cols-2 gap-3"><input type="number" min="1" className="input" placeholder="Price (Rs)" required {...register('price')} /><select className="input" required {...register('category')}><option value="">Category</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.icon} {c.name}</option>)}</select></div>
          <input className="input" placeholder="Area (optional)" {...register('area')} />
          <button className="btn-primary w-full">Save service</button>
        </form>
      </Modal>
    </>
  );
}
