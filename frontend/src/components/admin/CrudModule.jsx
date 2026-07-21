import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, ChevronLeft, ChevronRight, CheckCircle, XCircle } from 'lucide-react';
import adminApi from '../../services/adminApi';
import toast from 'react-hot-toast';

const CrudModule = ({ title, endpoint, columns, formFields }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [files, setFiles] = useState({});

  const limit = 10;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get(`${endpoint}?page=${page}&limit=${limit}&search=${searchTerm}`);
      setData(res.data.data || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch (err) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, searchTerm]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await adminApi.delete(`${endpoint}/${id}`);
        toast.success('Item deleted successfully');
        fetchData();
      } catch (err) {
        toast.error('Failed to delete item');
      }
    }
  };

  const openModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
    } else {
      setEditingItem(null);
      setFormData({});
    }
    setFiles({});
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });
      Object.keys(files).forEach(key => {
        if (files[key]) {
          formDataToSend.append(key, files[key]);
        }
      });

      if (editingItem) {
        await adminApi.put(`${endpoint}/${editingItem.id}`, formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Updated successfully');
      } else {
        await adminApi.post(endpoint, formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Created successfully');
      }
      setIsModalOpen(false);
      setFiles({});
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <button 
          onClick={() => openModal()} 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition flex items-center"
        >
          <Plus className="w-5 h-5 mr-1" /> Add New
        </button>
      </div>

      <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 mb-6 w-full max-w-md">
        <Search className="w-5 h-5 text-gray-400 mr-2" />
        <input 
          type="text" 
          placeholder={`Search ${title}...`} 
          className="bg-transparent focus:outline-none w-full text-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-sm font-medium text-gray-500">
              {columns.map((col, idx) => (
                <th key={idx} className="pb-3 px-4">{col.label}</th>
              ))}
              <th className="pb-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length + 1} className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="text-center py-8 text-gray-500">
                  No records found.
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                  {columns.map((col, idx) => (
                    <td key={idx} className="py-4 px-4 text-sm text-gray-900">
                      {col.render ? col.render(item[col.key], item) : item[col.key]}
                    </td>
                  ))}
                  <td className="py-4 px-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button onClick={() => openModal(item)} className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="flex justify-between items-center mt-6">
          <p className="text-sm text-gray-500">Page {page} of {totalPages}</p>
          <div className="flex space-x-2">
            <button 
              disabled={page === 1} 
              onClick={() => setPage(page - 1)}
              className="p-2 border border-gray-200 rounded-lg disabled:opacity-50"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button 
              disabled={page === totalPages} 
              onClick={() => setPage(page + 1)}
              className="p-2 border border-gray-200 rounded-lg disabled:opacity-50"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      )}

      {/* Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">{editingItem ? 'Edit' : 'Add'} {title}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><XCircle className="w-6 h-6" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {formFields.map((field, idx) => (
                <div key={idx}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                  {field.type === 'textarea' ? (
                    <textarea 
                      required={field.required}
                      rows="3"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      value={formData[field.key] || ''}
                      onChange={(e) => setFormData({...formData, [field.key]: e.target.value})}
                    />
                  ) : field.type === 'select' ? (
                    <select
                      required={field.required}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      value={formData[field.key] || ''}
                      onChange={(e) => setFormData({...formData, [field.key]: e.target.value})}
                    >
                      <option value="">Select...</option>
                      {field.options?.map((opt, i) => <option key={i} value={opt.value}>{opt.label}</option>)}
                    </select>
                 ) : field.type === 'file' ? (
  <div>
    {formData[field.key] && (
      <img 
        src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${formData[field.key]}`} 
        alt="Current" 
        className="w-20 h-20 object-cover rounded mb-2"
      />
    )}
    <input 
      type="file"
      required={!formData[field.key] && field.required}
      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-600 focus:outline-none"
      onChange={(e) => setFiles({...files, [field.key]: e.target.files[0]})}
    />
  </div>
                  ) : (
                    <input 
                      type={field.type || 'text'}
                      required={field.required}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      value={formData[field.key] || ''}
                      onChange={(e) => setFormData({...formData, [field.key]: e.target.type === 'number' ? Number(e.target.value) : e.target.value})}
                    />
                  )}
                </div>
              ))}
              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition">Cancel</button>
                <button type="submit" className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2" /> Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CrudModule;