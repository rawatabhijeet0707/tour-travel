import React, { useState, useEffect } from 'react';
import adminApi from '../../services/adminApi';
import toast from 'react-hot-toast';

const SiteSettingsPage = () => {
  const [settings, setSettings] = useState({
    companyName: '',
    email: '',
    phone: '',
    address: '',
    facebook: '',
    instagram: '',
    twitter: '',
    whatsapp: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await adminApi.get('/site-settings');
      setSettings(res.data);
    } catch (error) {
      toast.error('Failed to fetch settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminApi.put('/site-settings', settings);
      toast.success('Settings updated successfully');
    } catch (error) {
      toast.error('Failed to update settings');
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Site Settings</h1>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
        <input className="w-full p-3 border rounded" placeholder="Company Name" value={settings.companyName} onChange={(e) => setSettings({...settings, companyName: e.target.value})} />
        <input className="w-full p-3 border rounded" placeholder="Email" value={settings.email} onChange={(e) => setSettings({...settings, email: e.target.value})} />
        <input className="w-full p-3 border rounded" placeholder="Phone" value={settings.phone} onChange={(e) => setSettings({...settings, phone: e.target.value})} />
        <textarea className="w-full p-3 border rounded" placeholder="Address" value={settings.address} onChange={(e) => setSettings({...settings, address: e.target.value})} />
        <input className="w-full p-3 border rounded" placeholder="Facebook URL" value={settings.facebook} onChange={(e) => setSettings({...settings, facebook: e.target.value})} />
        <input className="w-full p-3 border rounded" placeholder="Instagram URL" value={settings.instagram} onChange={(e) => setSettings({...settings, instagram: e.target.value})} />
        <input className="w-full p-3 border rounded" placeholder="Twitter URL" value={settings.twitter} onChange={(e) => setSettings({...settings, twitter: e.target.value})} />
        <input className="w-full p-3 border rounded" placeholder="WhatsApp Number" value={settings.whatsapp} onChange={(e) => setSettings({...settings, whatsapp: e.target.value})} />
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Save Settings</button>
      </form>
    </div>
  );
};

export default SiteSettingsPage;