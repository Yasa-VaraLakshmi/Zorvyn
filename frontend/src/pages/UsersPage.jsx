import { useEffect, useState } from 'react';
import { fetchUsers, updateUserRole, updateUserStatus } from '../api/users';
import { Shield } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { isAdmin } from '../utils/roles';

const roleColors = {
  admin: 'badge-primary',
  analyst: 'badge-success',
  viewer: 'badge-neutral'
};

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuthStore();

  if (!isAdmin(user)) return <div className="text-white/70">Forbidden: Admins only.</div>;

  const load = async () => {
    setLoading(true);
    const { data } = await fetchUsers();
    setUsers(data.users);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const changeRole = async (id, role) => {
    await updateUserRole(id, role);
    load();
  };

  const changeStatus = async (id, status) => {
    await updateUserStatus(id, status);
    load();
  };

  if (loading) return <div className="loading loading-spinner text-primary"></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Shield />
        <div>
          <h2 className="text-xl font-semibold">User Management</h2>
          <p className="text-sm text-white/50">Admin only</p>
        </div>
      </div>

      <div className="overflow-x-auto glass rounded-2xl border border-white/5">
        <table className="table w-full">
          <thead>
            <tr className="text-white/70">
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <div className={`badge ${roleColors[user.role]}`}>{user.role}</div>
                </td>
                <td>
                  <input
                    type="checkbox"
                    className="toggle toggle-success"
                    checked={user.status === 'active'}
                    onChange={(e) => changeStatus(user.id, e.target.checked ? 'active' : 'inactive')}
                  />
                </td>
                <td>
                  <select
                    className="select select-bordered select-sm bg-base-200/60"
                    value={user.role}
                    onChange={(e) => changeRole(user.id, e.target.value)}
                  >
                    <option value="admin">Admin</option>
                    <option value="analyst">Analyst</option>
                    <option value="viewer">Viewer</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
