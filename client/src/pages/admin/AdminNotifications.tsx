import { useEffect, useState } from 'react';
import { adminGetSettings, adminUpdateSettings } from '../../api/client';
import { useToast } from '../../context/ToastContext';

export default function AdminNotifications() {
  const { addToast } = useToast();
  const [notifyOnOrder, setNotifyOnOrder] = useState(true);
  const [notifyOnNewUser, setNotifyOnNewUser] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminGetSettings()
      .then((s) => {
        setNotifyOnOrder(s.notifyOnOrder ?? true);
        setNotifyOnNewUser(s.notifyOnNewUser ?? false);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const save = async (field: 'notifyOnOrder' | 'notifyOnNewUser', value: boolean) => {
    setSaving(true);
    try {
      await adminUpdateSettings({ [field]: value });
      if (field === 'notifyOnOrder') setNotifyOnOrder(value);
      else setNotifyOnNewUser(value);
      addToast('Notification preference saved', 'success');
    } catch (err) {
      addToast((err as Error).message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-surface-900">Notifications</h1>
        <p className="mt-1 text-sm text-surface-500">Choose when you want to be notified (e.g. by email when configured).</p>
      </div>

      <div className="max-w-xl space-y-4 rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-surface-900">New order</p>
            <p className="text-sm text-surface-500">Get notified when a customer places an order.</p>
          </div>
          <button
            type="button"
            onClick={() => save('notifyOnOrder', !notifyOnOrder)}
            disabled={saving}
            className={`rounded-full px-4 py-2 text-sm font-medium ${notifyOnOrder ? 'bg-primary-100 text-primary-700' : 'bg-surface-100 text-surface-600'}`}
          >
            {notifyOnOrder ? 'On' : 'Off'}
          </button>
        </div>
        <div className="flex items-center justify-between border-t border-surface-200 pt-4">
          <div>
            <p className="font-medium text-surface-900">New user registration</p>
            <p className="text-sm text-surface-500">Get notified when someone creates an account.</p>
          </div>
          <button
            type="button"
            onClick={() => save('notifyOnNewUser', !notifyOnNewUser)}
            disabled={saving}
            className={`rounded-full px-4 py-2 text-sm font-medium ${notifyOnNewUser ? 'bg-primary-100 text-primary-700' : 'bg-surface-100 text-surface-600'}`}
          >
            {notifyOnNewUser ? 'On' : 'Off'}
          </button>
        </div>
      </div>
    </div>
  );
}
