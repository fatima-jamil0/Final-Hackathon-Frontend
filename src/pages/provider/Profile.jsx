import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { UploadCloud, FileText, BadgeCheck } from 'lucide-react';
import api, { errMsg } from '../../services/api';
import { PageHeader, Spinner, StatusBadge } from '../../components/ui';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function ProviderProfile() {
  const [p, setP] = useState(null);
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState({});
  const [files, setFiles] = useState([]);
  const [docType, setDocType] = useState('CNIC');
  const [slots, setSlots] = useState(days.map((_, i) => ({ dayOfWeek: i, startTime: '09:00', endTime: '18:00', isAvailable: i > 0 })));
  const [busy, setBusy] = useState(false);

  const load = () => api.get('/providers/me/profile').then((r) => { setP(r.data.provider); setForm({ category: r.data.provider.category?._id || '', bio: r.data.provider.bio, experienceYears: r.data.provider.experienceYears, city: r.data.provider.city, area: r.data.provider.area }); });
  useEffect(() => {
    load(); api.get('/services/categories').then((r) => setCats(r.data.categories));
    api.get('/providers/me/profile').then((r) => api.get(`/availability/${r.data.provider._id}`)).then((r) => { if (r.data.slots.length) setSlots(days.map((_, i) => r.data.slots.find((s) => s.dayOfWeek === i) || { dayOfWeek: i, startTime: '09:00', endTime: '18:00', isAvailable: false })); });
  }, []);

  const save = async (e) => { e.preventDefault(); try { await api.put('/providers/me', form); toast.success('Profile saved'); load(); } catch (x) { toast.error(errMsg(x)); } };
  const upload = async () => {
    if (!files.length) return toast.error('Choose files first');
    const fd = new FormData(); fd.append('docType', docType); files.forEach((f) => fd.append('documents', f));
    setBusy(true);
    try { await api.post('/providers/me/documents', fd); toast.success('Uploaded! Waiting for admin approval.'); setFiles([]); load(); } catch (x) { toast.error(errMsg(x)); } finally { setBusy(false); }
  };
  const saveSlots = async () => { try { await api.put('/availability', { slots }); toast.success('Availability saved'); } catch (x) { toast.error(errMsg(x)); } };
  const setSlot = (i, k, v) => setSlots((s) => s.map((x, j) => (j === i ? { ...x, [k]: v } : x)));

  if (!p) return <Spinner />;
  return (
    <>
      <PageHeader title="Profile & documents"><div className="flex items-center gap-2">{p.isVerified && <span className="flex items-center gap-1 text-sm font-semibold text-brand-600"><BadgeCheck className="h-5 w-5" /> Verified</span>}<StatusBadge status={p.status} /></div></PageHeader>
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={save} className="card space-y-3 p-6"><h3 className="font-bold">Your information</h3>
          <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option value="">Category</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.icon} {c.name}</option>)}</select>
          <textarea rows="3" className="input" placeholder="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          <div className="grid grid-cols-3 gap-3"><input className="input" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /><input className="input" placeholder="Area" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} /><input type="number" min="0" className="input" placeholder="Years" value={form.experienceYears} onChange={(e) => setForm({ ...form, experienceYears: e.target.value })} /></div>
          <button className="btn-primary">Save profile</button></form>

        <div className="card space-y-3 p-6"><h3 className="font-bold">Verification documents</h3>
          {p.adminNote && p.status === 'rejected' && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-600">Admin note: {p.adminNote}</p>}
          <select className="input" value={docType} onChange={(e) => setDocType(e.target.value)}>{['CNIC', 'Certificate', 'Trade licence', 'Other'].map((d) => <option key={d}>{d}</option>)}</select>
          <label className="grid cursor-pointer place-items-center gap-1 rounded-2xl border-2 border-dashed border-brand-300 p-6 text-center text-sm text-slate-500 transition hover:bg-brand-50 dark:hover:bg-brand-900/30"><UploadCloud className="h-8 w-8 text-brand-600" />{files.length ? files.map((f) => f.name).join(', ') : 'Click to choose JPG, PNG, WEBP or PDF (max 5MB)'}<input type="file" multiple hidden accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => setFiles([...e.target.files])} /></label>
          <button disabled={busy} onClick={upload} className="btn-primary w-full">{busy ? 'Uploading…' : 'Upload documents'}</button>
          {p.documents.map((d) => <a key={d._id} href={d.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm hover:bg-brand-50 dark:bg-slate-800"><FileText className="h-4 w-4 text-brand-600" />{d.docType} · {d.originalName}</a>)}
        </div>

        <div className="card space-y-3 p-6 lg:col-span-2"><h3 className="font-bold">Weekly availability</h3>
          <div className="grid gap-2 md:grid-cols-2">{slots.map((s, i) => (
            <div key={i} className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800"><label className="flex w-28 items-center gap-2"><input type="checkbox" checked={s.isAvailable} onChange={(e) => setSlot(i, 'isAvailable', e.target.checked)} />{days[i]}</label><input type="time" className="input py-1" value={s.startTime} onChange={(e) => setSlot(i, 'startTime', e.target.value)} /><span>–</span><input type="time" className="input py-1" value={s.endTime} onChange={(e) => setSlot(i, 'endTime', e.target.value)} /></div>
          ))}</div>
          <button onClick={saveSlots} className="btn-primary">Save availability</button></div>
      </div>
    </>
  );
}
