import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Search, Check, X, FileText } from 'lucide-react';
import api, { errMsg } from '../../services/api';
import { PageHeader, Spinner, StatusBadge, Empty } from '../../components/ui';

export default function AdminProviders() {
  const [list, setList] = useState(null);
  const [status, setStatus] = useState('pending');
  const [search, setSearch] = useState('');
  const load = () => api.get('/admin/providers', { params: { status, search } }).then((r) => setList(r.data.providers));
  useEffect(() => { setList(null); const t = setTimeout(load, 250); return () => clearTimeout(t); }, [status, search]);

  const review = async (p, action) => {
    const note = action === 'reject' ? prompt('Reason for rejection (shown to provider)') : '';
    if (action === 'reject' && note === null) return;
    try { await api.patch(`/admin/providers/${p._id}/review`, { action, note }); toast.success(action === 'approve' ? 'Provider approved ✅' : 'Provider rejected'); load(); } catch (e) { toast.error(errMsg(e)); }
  };
  return (
    <>
      <PageHeader title="Provider applications" sub="Review documents, then approve or reject" />
      <div className="mb-5 flex flex-wrap gap-2">
        {['pending', 'approved', 'rejected', ''].map((s) => <button key={s} onClick={() => setStatus(s)} className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${status === s ? 'bg-brand-600 text-white' : 'bg-white dark:bg-slate-900'}`}>{s || 'all'}</button>)}
        <div className="relative ms-auto min-w-52"><Search className="absolute start-3 top-3 h-4 w-4 text-slate-400" /><input className="input ps-9" placeholder="Search name or email" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      </div>
      {!list ? <Spinner /> : list.length === 0 ? <Empty emoji="🧑‍🔧" text="No providers here" /> : (
        <div className="grid gap-4 lg:grid-cols-2">{list.map((p) => (
          <div key={p._id} className="card space-y-3 p-5">
            <div className="flex items-start justify-between"><div><p className="text-lg font-bold">{p.user?.name}</p><p className="text-sm text-slate-500">{p.user?.email} · {p.user?.phone || 'no phone'}</p><p className="text-sm text-slate-500">{p.category?.icon} {p.category?.name || 'No category'} · {p.area || p.city} · {p.experienceYears} yrs</p></div><StatusBadge status={p.status} /></div>
            {p.bio && <p className="text-sm">{p.bio}</p>}
            <div className="space-y-1">{p.documents.length === 0 ? <p className="text-xs text-amber-600">No documents uploaded yet</p> : p.documents.map((d) => <a key={d._id} href={d.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-brand-600 hover:underline"><FileText className="h-4 w-4" />{d.docType} · {d.originalName}</a>)}</div>
            <div className="flex gap-2">{p.status !== 'approved' && <button onClick={() => review(p, 'approve')} className="btn-primary btn-sm"><Check className="h-4 w-4" /> Approve</button>}{p.status !== 'rejected' && <button onClick={() => review(p, 'reject')} className="btn-danger btn-sm"><X className="h-4 w-4" /> Reject</button>}</div>
          </div>
        ))}</div>
      )}
    </>
  );
}
