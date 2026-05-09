import { useEffect, useState } from 'react';
import { adminGetUsers } from '../../api/client';

interface UserRow {
  _id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export default function AdminUsers() {
  const [data, setData] = useState<{ users: UserRow[]; total: number; page: number; pages: number }>({
    users: [],
    total: 0,
    page: 1,
    pages: 0,
  });
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params: { page: number; limit: number; search?: string; role?: string } = { page: data.page, limit: 20 };
    if (search.trim()) params.search = search.trim();
    if (roleFilter) params.role = roleFilter;
    adminGetUsers(params)
      .then(setData)
      .catch(() => setData({ users: [], total: 0, page: 1, pages: 0 }))
      .finally(() => setLoading(false));
  }, [data.page, search, roleFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-surface-900">Users</h1>
        <p className="mt-1 text-sm text-surface-500">Manage customer and admin accounts.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setData((d) => ({ ...d, page: 1 })); }}
          className="input max-w-xs py-2 text-sm"
        />
        <select
          value={roleFilter}
          onChange={(e) => { setRoleFilter(e.target.value); setData((d) => ({ ...d, page: 1 })); }}
          className="input w-36 py-2 text-sm"
        >
          <option value="">All roles</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
        </div>
      ) : (
        <div className="rounded-xl border border-surface-200 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-surface-200">
              <thead className="bg-surface-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-600">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 bg-white">
                {data.users.map((u) => (
                  <tr key={u._id}>
                    <td className="px-4 py-3 font-medium text-surface-900">{u.name}</td>
                    <td className="px-4 py-3 text-surface-600">{u.email}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${u.role === 'admin' ? 'bg-primary-100 text-primary-700' : 'bg-surface-100 text-surface-600'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-surface-500 text-sm">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.pages > 1 && (
            <div className="flex items-center justify-between border-t border-surface-200 px-4 py-3">
              <p className="text-sm text-surface-600">Page {data.page} of {data.pages}</p>
              <div className="flex gap-2">
                <button type="button" disabled={data.page <= 1} onClick={() => setData((d) => ({ ...d, page: d.page - 1 }))} className="rounded-lg border border-surface-200 px-3 py-1.5 text-sm disabled:opacity-50">Previous</button>
                <button type="button" disabled={data.page >= data.pages} onClick={() => setData((d) => ({ ...d, page: d.page + 1 }))} className="rounded-lg border border-surface-200 px-3 py-1.5 text-sm disabled:opacity-50">Next</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
