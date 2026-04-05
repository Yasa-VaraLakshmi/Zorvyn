import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Table, Users, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { isAdmin, isAnalyst } from '../utils/roles';

const Sidebar = () => {
  const { user, logout } = useAuthStore();

  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    ...(isAnalyst(user) || isAdmin(user)
      ? [{ to: '/records', label: 'Records', icon: <Table size={18} /> }]
      : []),
    ...(isAdmin(user) ? [{ to: '/users', label: 'Users', icon: <Users size={18} /> }] : [])
  ];

  return (
    <motion.aside
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 min-h-screen bg-base-200/80 backdrop-blur-xl border-r border-white/5 p-4 sticky top-0"
    >
      <div className="flex items-center gap-2 px-2 py-3 mb-4">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-lg text-white">
          FD
        </div>
        <div>
          <p className="font-semibold text-white">Finance Desk</p>
          <p className="text-xs text-white/50">Role: {user?.role}</p>
        </div>
      </div>
      <nav className="space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-xl transition ${
                isActive ? 'bg-primary/20 text-primary' : 'text-white/70 hover:bg-white/5'
              }`
            }
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
      <button
        onClick={logout}
        className="mt-6 flex items-center gap-2 px-3 py-2 rounded-xl text-white/70 hover:bg-white/5 w-full"
      >
        <LogOut size={18} /> Logout
      </button>
    </motion.aside>
  );
};

export default Sidebar;
