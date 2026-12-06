import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import ProviderPublic from './pages/ProviderPublic';
import Login from './pages/Login';
import Register from './pages/Register';
import Track from './pages/Track';
import NotificationsPage from './pages/NotificationsPage';
import CustomerOverview from './pages/customer/Overview';
import CustomerBookings from './pages/customer/Bookings';
import CustomerWallet from './pages/customer/Wallet';
import ProviderOverview from './pages/provider/Overview';
import ProviderJobs from './pages/provider/Jobs';
import ProviderServices from './pages/provider/MyServices';
import ProviderProfile from './pages/provider/Profile';
import AdminOverview from './pages/admin/Overview';
import AdminProviders from './pages/admin/Providers';
import AdminBookings from './pages/admin/Bookings';
import AdminUsers from './pages/admin/Users';
import AdminCatalog from './pages/admin/Catalog';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/providers/:id" element={<ProviderPublic />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/track" element={<ProtectedRoute roles={['customer']}><Track /></ProtectedRoute>} />
      </Route>

      <Route path="/customer" element={<ProtectedRoute roles={['customer']}><DashboardLayout role="customer" /></ProtectedRoute>}>
        <Route index element={<CustomerOverview />} />
        <Route path="bookings" element={<CustomerBookings />} />
        <Route path="wallet" element={<CustomerWallet />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>

      <Route path="/provider" element={<ProtectedRoute roles={['provider']}><DashboardLayout role="provider" /></ProtectedRoute>}>
        <Route index element={<ProviderOverview />} />
        <Route path="jobs" element={<ProviderJobs />} />
        <Route path="services" element={<ProviderServices />} />
        <Route path="profile" element={<ProviderProfile />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>

      <Route path="/admin" element={<ProtectedRoute roles={['admin']}><DashboardLayout role="admin" /></ProtectedRoute>}>
        <Route index element={<AdminOverview />} />
        <Route path="providers" element={<AdminProviders />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="catalog" element={<AdminCatalog />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>

      <Route path="*" element={<div className="grid min-h-screen place-items-center text-center"><div><p className="text-6xl">🧭</p><h1 className="mt-4 text-2xl font-bold">Page not found</h1><a href="/" className="btn-primary mt-4">Go home</a></div></div>} />
    </Routes>
  );
}
