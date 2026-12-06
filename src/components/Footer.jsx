import { Link } from 'react-router-dom';
import { Logo } from './Navbar';
import { usePrefs } from '../context/PrefsContext';

export default function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="mt-20 bg-brand-900 text-brand-100">
      <div className="container-x grid gap-8 py-12 md:grid-cols-4">
        <div className="md:col-span-2"><Logo light /><p className="mt-3 max-w-sm text-sm text-brand-200">{t('footer_text')}</p></div>
        <div className="space-y-2 text-sm"><p className="font-semibold text-white">Explore</p><Link className="block hover:text-gold-400" to="/services">{t('nav_services')}</Link><Link className="block hover:text-gold-400" to="/register">{t('register')}</Link><Link className="block hover:text-gold-400" to="/login">{t('login')}</Link></div>
        <div className="space-y-2 text-sm"><p className="font-semibold text-white">Contact</p><p>support@sahulat.pk</p><p>Karachi, Pakistan</p></div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-brand-300">© {new Date().getFullYear()} Sahulat. Payments in this demo are simulated.</div>
    </footer>
  );
}
