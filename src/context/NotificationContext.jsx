import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';
import api, { API_URL } from '../services/api';
import { useAuth } from './AuthContext';

const Ctx = createContext();
export const useNotifications = () => useContext(Ctx);
const SOCKET_URL = API_URL.replace(/\/api\/?$/, '');

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const [bookingTick, setBookingTick] = useState(0); // pages watch this number to reload bookings live

  const load = useCallback(async () => {
    const { data } = await api.get('/notifications');
    setItems(data.notifications);
    setUnread(data.unreadCount);
  }, []);

  useEffect(() => {
    if (!user) { setItems([]); setUnread(0); return; }
    load().catch(() => {});
    // Socket.IO connection, authenticated with the JWT
    const socket = io(SOCKET_URL, { auth: { token: localStorage.getItem('token') } });
    socket.on('notification', (n) => {
      setItems((p) => [n, ...p]);
      setUnread((u) => u + 1);
      toast(`${n.title}: ${n.message}`, { icon: '🔔' });
    });
    socket.on('booking:update', () => setBookingTick((t) => t + 1));
    return () => socket.disconnect();
  }, [user?._id, load]);

  const markRead = async (id) => {
    await api.patch(`/notifications/${id}/read`);
    setItems((p) => p.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
    setUnread((u) => Math.max(0, u - 1));
  };
  const markAll = async () => {
    await api.patch('/notifications/read-all');
    setItems((p) => p.map((n) => ({ ...n, isRead: true })));
    setUnread(0);
  };

  return <Ctx.Provider value={{ items, unread, bookingTick, markRead, markAll }}>{children}</Ctx.Provider>;
}
