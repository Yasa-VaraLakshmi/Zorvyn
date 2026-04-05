import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';

const LoginPage = () => {
  const { login, loading, token } = useAuthStore();
  const [form, setForm] = useState({ email: 'admin@demo.com', password: 'Password123!' });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  if (token) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(form);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-base-200 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl glass rounded-3xl p-10"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-primary">Welcome back</p>
            <h1 className="text-3xl font-bold text-white">Finance Desk</h1>
          </div>
          <div className="badge badge-outline border-primary text-primary">Demo Ready</div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label text-sm text-white/60">Email</label>
            <input
              type="email"
              className="input input-bordered w-full bg-base-200/60"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="label text-sm text-white/60">Password</label>
            <input
              type="password"
              className="input input-bordered w-full bg-base-200/60"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          {error && <p className="text-error text-sm">{error}</p>}
          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
          <p className="text-xs text-white/50">
            Demo users: admin@demo.com (Admin), analyst@demo.com (Analyst), viewer@demo.com (Viewer) with
            password Password123!
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;
