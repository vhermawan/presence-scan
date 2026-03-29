import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addStudent } from '../api/sheets';

export default function AdminAddStudent() {
  const [name, setName] = useState('');
  const [nim, setNim] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await addStudent(name.trim(), nim.trim());
      setSuccess(`Mahasiswa "${name}" berhasil ditambahkan!`);
      setName('');
      setNim('');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-indigo-700 text-white px-6 py-4">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button onClick={() => navigate('/admin/dashboard')} className="text-indigo-200 hover:text-white">
            ←
          </button>
          <div>
            <h1 className="text-xl font-bold">Tambah Mahasiswa</h1>
            <p className="text-indigo-200 text-sm">Input data mahasiswa baru</p>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Contoh: Budi Santoso"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                NIM <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={nim}
                onChange={e => setNim(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                placeholder="Contoh: 2021001"
                required
              />
              <p className="text-gray-400 text-xs mt-1">NIM harus unik (tidak boleh sama)</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                {success}
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-indigo-700 hover:bg-indigo-800 disabled:bg-indigo-300 text-white font-semibold py-2.5 rounded-lg transition-colors"
              >
                {loading ? 'Menyimpan...' : 'Simpan'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/dashboard')}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2.5 rounded-lg"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
