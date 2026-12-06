import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const Ctx = createContext();
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On page load: if a token exists, ask backend who we are
  useEffect(() => {
    if (!localStorage.getItem('token')) return setLoading(false);
    api.get('/auth/me').then((r) => setUser(r.data.user)).catch(() => localStorage.removeItem('token')).finally(() => setLoading(false));
  }, []);

  const saveAuth = (data) => { localStorage.setItem('token', data.token); setUser(data.user); return data.user; };
  const login = async (body) => saveAuth((await api.post('/auth/login', body)).data);
  const register = async (body) => saveAuth((await api.post('/auth/register', body)).data);
  const logout = () => { localStorage.removeItem('token'); setUser(null); };
  const refreshUser = async () => setUser((await api.get('/auth/me')).data.user);

  return <Ctx.Provider value={{ user, loading, login, register, logout, refreshUser }}>{children}</Ctx.Provider>;
}
