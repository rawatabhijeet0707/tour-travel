import React, { useState, useEffect } from 'react';
import { Save, CreditCard } from 'lucide-react';
import adminApi from '../../services/adminApi';
import toast from 'react-hot-toast';

const PaymentSettings = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    razorpayKeyId: '',
    razorpayKeySecret: '',
    razorpayMode: 'test',
    payuMerchantKey: '',
    payuSalt: '',
    payuMode: 'test',
    isActive: true
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await adminApi.get('/payment-settings');
      setSettings(res.data.data || {});
    } catch (err) {
      toast.error('Failed to fetch settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await adminApi.get('/payment-settings');
      const existingId = res.data.data?.id;
      
      if (existingId) {
        await adminApi.put(`/payment-settings/${existingId}`, settings);
      } else {
        await adminApi.post('/payment-settings', settings);
      }
      toast.success('Settings saved successfully');
      fetchSettings();
    } catch (err) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
          <CreditCard className="w-8 h-8 mr-3 text-blue-600" /> Payment Settings
        </h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-6">
          <h2 className="text-xl font-semibold text-gray-900 border-b pb-4">Razorpay Settings</h2>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Key ID</label>
              <input
                type="text"
                name="razorpayKeyId"
                value={settings.razorpayKeyId || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Key Secret</label>
              <input
                type="password"
                name="razorpayKeySecret"
                value={settings.razorpayKeySecret || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mode</label>
              <select
                name="razorpayMode"
                value={settings.razorpayMode || 'test'}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="test">Test</option>
                <option value="live">Live</option>
              </select>
            </div>
          </div>

          <h2 className="text-xl font-semibold text-gray-900 border-b pb-4 mt-8">PayU Settings</h2>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Merchant Key</label>
              <input
                type="text"
                name="payuMerchantKey"
                value={settings.payuMerchantKey || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Salt</label>
              <input
                type="password"
                name="payuSalt"
                value={settings.payuSalt || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mode</label>
              <select
                name="payuMode"
                value={settings.payuMode || 'test'}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="test">Test</option>
                <option value="live">Live</option>
              </select>
            </div>
          </div>

          <div className="flex items-center mt-6">
            <input
              type="checkbox"
              name="isActive"
              checked={settings.isActive}
              onChange={(e) => setSettings({ ...settings, isActive: e.target.checked })}
              className="w-5 h-5 text-blue-600 rounded"
            />
            <label className="ml-3 text-sm font-medium text-gray-700">Active</label>
          </div>

          <div className="pt-6">
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition flex items-center disabled:opacity-50"
            >
              <Save className="w-5 h-5 mr-2" /> {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentSettings;