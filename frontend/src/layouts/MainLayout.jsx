import { Outlet, Navigate, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { useAuthStore } from '../store/authStore';

const MainLayout = () => {
  const { user, token } = useAuthStore();
  const location = useLocation();

  if (!token || !user) return <Navigate to="/login" state={{ from: location }} replace />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-base-200 text-white">
      <div className="grid grid-cols-[260px_1fr]">
        <Sidebar />
        <div className="min-h-screen flex flex-col">
          <Topbar />
          <main className="p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
