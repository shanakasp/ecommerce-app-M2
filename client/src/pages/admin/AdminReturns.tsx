import { useEffect, useState } from 'react';
import {
  adminGetReturns,
  adminCreateReturn,
  adminUpdateReturnStatus,
  adminDeleteReturn,
  adminGetOrders,
} from '../../api/client';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/admin/ConfirmModal';
import type { AdminReturn, ReturnItem } from '../../api/client';
import type { Order } from '../../types';

const STATUS_OPTIONS = ['requested', 'approved', 'refunded', 'rejected'];

export default function AdminReturns() {
  const { addToast } = useToast();
  const [data, setData] = useState<{ returns: AdminReturn[]; total: number; page: number; pages: number }>({ returns: [], total: 0, page: 1, pages: 0 });
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [formOrderId, setFormOrderId] = useState('');
  const [formItems, setFormItems] = useState<ReturnItem[]>([{ productName: '', quantity: 1, reason: '' }]);
  const [formNotes, setFormNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminReturn | null>(null);

  const load = () => {
    setLoading(true);
    const params: { page: number; limit: number; status?: string } = { page: data.page, limit: 20 };
    if (statusFilter) params.status = statusFilter;
    adminGetReturns(params)
      .then(setData)
      .catch(() => setData({ returns: [], total: 0, page: 1, pages: 0 }))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [data.page, statusFilter]);

  useEffect(() => {
    if (showForm) adminGetOrders({ limit: 100 }).then((r) => setOrders(r.orders)).catch(() => setOrders([]));
  }, [showForm]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const items = formItems.filter((i) => i.productName.trim());
    if (!formOrderId.trim() || items.length === 0) {
      addToast('Select an order and add at least one item', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await adminCreateReturn({ orderId: formOrderId.trim(), items, notes: formNotes || undefined });
      addToast('Return created', 'success');
      setShowForm(false);
      setFormOrderId('');
      setFormItems([{ productName: '', quantity: 1, reason: '' }]);
      setFormNotes('');
      load();
    } catch (err) {
      addToast((err as Error).message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await adminUpdateReturnStatus(id, status);
      addToast('Status updated', 'success');
      load();
    } catch (err) {
      addToast((err as Error).message, 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await adminDeleteReturn(deleteTarget._id);
      addToast('Return deleted', 'success');
      setDeleteTarget(null);
      load();
    } catch (err) {
      addToast((err as Error).message, 'error');
    }
  };

  const addFormItem = () => setFormItems((prev) => [...prev, { productName: '', quantity: 1, reason: '' }]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Returns</h1>
          <p className="mt-1 text-sm text-surface-500">Manage return requests.</p>
        </div>
        <button type="button" onClick={() => setShowForm(true)} className="btn-primary rounded-lg px-4 py-2 text-sm">
          Add return
        </button>
      </div>

      <div className="flex gap-3">
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setData((d) => ({ ...d, page: 1 })); }} className="input w-40 py-2 text-sm">
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {showForm && (
        <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-surface-900">Create return</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-surface-700">Order</label>
              <select value={formOrderId} onChange={(e) => setFormOrderId(e.target.value)} className="input mt-1 w-full py-2" required>
                <option value="">Select order</option>
                {orders.map((o) => <option key={o.orderId} value={o.orderId}>{o.orderId} — ${o.total?.toFixed(2)}</option>)}
              </select>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-surface-700">Items</label>
                <button type="button" onClick={addFormItem} className="text-sm text-primary-600">+ Add item</button>
              </div>
              {formItems.map((item, i) => (
                <div key={i} className="mt-2 flex gap-2">
                  <input placeholder="Product name" value={item.productName} onChange={(e) => setFormItems((prev) => prev.map((p, j) => j === i ? { ...p, productName: e.target.value } : p))} className="input flex-1 py-2 text-sm" />
                  <input type="number" min={1} value={item.quantity} onChange={(e) => setFormItems((prev) => prev.map((p, j) => j === i ? { ...p, quantity: parseInt(e.target.value, 10) || 1 } : p))} className="input w-20 py-2 text-sm" />
                  <input placeholder="Reason" value={item.reason} onChange={(e) => setFormItems((prev) => prev.map((p, j) => j === i ? { ...p, reason: e.target.value } : p))} className="input flex-1 py-2 text-sm" />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700">Notes</label>
              <textarea value={formNotes} onChange={(e) => setFormNotes(e.target.value)} className="input mt-1 w-full py-2" rows={2} />
            </div>
            <div className="flex gap-2">
              <button type="submit" disabled={submitting} className="btn-primary rounded-lg px-4 py-2 text-sm">Save</button>
              <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border border-surface-200 px-4 py-2 text-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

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
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Order</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Items</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-surface-500">Status</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-surface-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 bg-white">
                {data.returns.map((r) => (
                  <tr key={r._id}>
                    <td className="px-4 py-3 font-medium text-surface-900">{r.orderId}</td>
                    <td className="px-4 py-3 text-sm text-surface-600">{r.items?.length ?? 0} item(s)</td>
                    <td className="px-4 py-3">
                      <select value={r.status} onChange={(e) => handleStatusChange(r._id, e.target.value)} className="rounded border border-surface-200 px-2 py-1 text-sm">
                        {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" onClick={() => setDeleteTarget(r)} className="text-sm text-red-600 hover:text-red-700">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmModal open={!!deleteTarget} title="Delete return" message="Remove this return record?" confirmLabel="Delete" variant="danger" onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
