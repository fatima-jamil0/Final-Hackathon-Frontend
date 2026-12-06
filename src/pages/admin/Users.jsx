import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Search } from 'lucide-react';
import api, { errMsg } from '../../services/api';
import { PageHeader, Spinner, Empty, fmtDate } from '../../components/ui';

export default function AdminUsers() {
  const [list, setList] = useState(null);
  const [role, setRole] = useState('');
  const [search, setSearch] = useState('');
  const load = () => api.get('/admin/users', { params: { role, search } }).then((r) => setList(r.data.users));
  useEffect(() => { setList(null); const t = setTimeout(load, 250); return () => clearTimeout(t); }, [role, search]);
  const toggle = async (u) => { try { await api.patch(`/admin/users/${u._id}/toggle`); toast.success(u.isActive ? 'User disabled' : 'User enabled'); load(); } catch (e) { toast.error(errMsg(e)); } };
  return (
    <>
      <PageHeader title="Users" sub="Search customers and providers" />
      <div className="mb-5 flex flex-wrap gap-2">
        {['', 'customer', 'provider', 'admin'].map((r) => <button key={r} onClick={() => setRole(r)} className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${role === r ? 'bg-brand-600 text-white' : 'bg-white dark:bg-slate-900'}`}>{r || 'all'}</button>)}
        <div className="relative ms-auto min-w-52"><Search className="absolute start-3 top-3 h-4 w-4 text-slate-400" /><input className="input ps-9" placeholder="Search name or email" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      </div>
      {!list ? <Spinner /> : list.length === 0 ? <Empty text="No users found" /> : (
        <div className="card overflow-x-auto"><table className="w-full min-w-[640px] text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800"><tr>{['Name', 'Email', 'Role', 'City', 'Joined', ''].map((h) => <th key={h} className="p-3 text-start">{h}</th>)}</tr></thead>
          <tbody>{list.map((u) => <tr key={u._id} className="border-t border-slate-100 dark:border-slate-800"><td className="p-3 font-semibold">{u.name}</td><td className="p-3">{u.email}</td><td className="p-3 capitalize">{u.role}</td><td className="p-3">{u.city}</td><td className="p-3">{fmtDate(u.createdAt)}</td><td className="p-3"><button onClick={() => toggle(u)} className={`btn-sm rounded-lg border px-3 py-1 text-xs font-semibold ${u.isActive ? 'border-rose-200 text-rose-600' : 'border-emerald-200 text-emerald-600'}`}>{u.isActive ? 'Disable' : 'Enable'}</button></td></tr>)}</tbody>
        </table></div>
      )}
    </>
  );
}
