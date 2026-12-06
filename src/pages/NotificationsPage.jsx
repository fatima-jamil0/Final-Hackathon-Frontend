import { CheckCheck } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import { usePrefs } from '../context/PrefsContext';
import { PageHeader, Empty, fmtDate } from '../components/ui';

export default function NotificationsPage() {
  const { items, unread, markRead, markAll } = useNotifications();
  const { t } = usePrefs();
  return (
    <div className="max-w-3xl">
      <PageHeader title={t('notifications')} sub={`${unread} unread`}>{unread > 0 && <button onClick={markAll} className="btn-ghost btn-sm"><CheckCheck className="h-4 w-4" /> Mark all as read</button>}</PageHeader>
      {items.length === 0 ? <Empty emoji="🔔" text="No notifications yet" /> : (
        <div className="space-y-3">
          {items.map((n) => (
            <div key={n._id} onClick={() => !n.isRead && markRead(n._id)} className={`card flex cursor-pointer items-start gap-3 p-4 ${n.isRead ? 'opacity-60' : 'border-brand-300 bg-brand-50/50 dark:bg-brand-900/20'}`}>
              {!n.isRead && <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-600" />}
              <div><p className="font-semibold">{n.title}</p><p className="text-sm text-slate-600 dark:text-slate-300">{n.message}</p><p className="mt-1 text-xs text-slate-400">{fmtDate(n.createdAt)}</p></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
