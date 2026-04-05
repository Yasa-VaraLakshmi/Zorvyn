import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';

const Topbar = () => {
  const { user } = useAuthStore();
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex items-center justify-between py-4 px-6 bg-base-100/60 backdrop-blur-xl border-b border-white/5 sticky top-0 z-10"
    >
      <div>
        <h1 className="text-lg font-semibold text-white">Finance Dashboard</h1>
        <p className="text-xs text-white/50">Smarter insights, faster decisions.</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="avatar placeholder">
          <div className="bg-primary/20 text-primary rounded-full w-10">
            <span>{user?.name?.charAt(0)}</span>
          </div>
        </div>
        <div>
          <p className="text-sm text-white">{user?.name}</p>
          <p className="text-xs text-white/50">{user?.email}</p>
        </div>
      </div>
    </motion.header>
  );
};

export default Topbar;
