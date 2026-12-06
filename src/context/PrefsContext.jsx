import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from './translations';

const Ctx = createContext();
export const usePrefs = () => useContext(Ctx);

export function PrefsProvider({ children }) {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', lang);
  }, [lang]);

  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;
  const toggleTheme = () => setTheme((x) => (x === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => setLang((x) => (x === 'en' ? 'ur' : 'en'));

  return <Ctx.Provider value={{ theme, lang, t, toggleTheme, toggleLang }}>{children}</Ctx.Provider>;
}
