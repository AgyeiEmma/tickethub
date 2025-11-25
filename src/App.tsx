import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from '@/contexts/AuthContext';
import { Toaster } from '@/components/ui/toaster';
import Home from "./components/home";
import EventsPage from '@/pages/EventsPage';
import EventDetailPage from '@/pages/EventDetailPage';
import CheckoutPage from '@/pages/CheckoutPage';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import UserAuthPage from '@/pages/UserAuthPage';
import UserDashboard from '@/pages/UserDashboard';
import SuperAdminDashboard from '@/pages/SuperAdminDashboard';
import SubAdminDashboard from '@/pages/SubAdminDashboard';

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<p>Loading...</p>}>
        <>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:id" element={<EventDetailPage />} />
            <Route path="/checkout/:id" element={<CheckoutPage />} />
            <Route path="/user/auth" element={<UserAuthPage />} />
            <Route path="/user/dashboard" element={<UserDashboard />} />
            <Route path="/login/superadmin" element={<LoginPage role="superadmin" />} />
            <Route path="/login/subadmin" element={<LoginPage role="subadmin" />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/admin/super" element={<SuperAdminDashboard />} />
            <Route path="/admin/sub" element={<SubAdminDashboard />} />
          </Routes>
          <Toaster />
        </>
      </Suspense>
    </AuthProvider>
  );
}

export default App;