import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getStudents, resetPresence } from '../api/sheets';
import { formatDate } from '../utils/token';
import type { Student } from '../types';

export default function AdminDashboard() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchNim, setSearchNim] = useState('');
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const handleReset = async (nim: string) => {
    if (!confirm(`Reset kehadiran untuk NIM ${nim}?`)) return;
    try {
      await resetPresence(nim);
      await fetchStudents();
    } catch (e) {
      alert((e as Error).message);
    }
  };

  const filtered = students.filter(s =>
    String(s?.nim ?? '').toLowerCase().includes(searchNim.toLowerCase()) ||
    String(s?.name ?? '').toLowerCase().includes(searchNim.toLowerCase())
  );

  const presentCount = students.filter(s => s.presenceAt).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-indigo-700 text-white px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Dashboard Admin</h1>
            <p className="text-indigo-200 text-sm">Kelola data kehadiran mahasiswa</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-indigo-600 hover:bg-indigo-500 px-4 py-1.5 rounded-lg text-sm"
          >
            Keluar
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-indigo-700">{students.length}</div>
            <div className="text-gray-500 text-sm">Total Mahasiswa</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-green-600">{presentCount}</div>
            <div className="text-gray-500 text-sm">Sudah Hadir</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-red-500">{students.length - presentCount}</div>
            <div className="text-gray-500 text-sm">Belum Hadir</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => navigate('/admin/add-student')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            + Tambah Mahasiswa
          </button>
          <button
            onClick={() => navigate('/admin/qr')}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            📱 Tampilkan QR Absen
          </button>
          <button
            onClick={fetchStudents}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium"
          >
            🔄 Refresh
          </button>
        </div>

        {/* Search */}
        <input
          type="text"
          value={searchNim}
          onChange={e => setSearchNim(e.target.value)}
          placeholder="Cari nama atau NIM..."
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {loading ? (
            <div className="text-center py-12 text-gray-400">Memuat data...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              {students.length === 0 ? 'Belum ada data mahasiswa' : 'Mahasiswa tidak ditemukan'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">No</th>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">Nama</th>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">NIM</th>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">Status</th>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">Waktu Hadir</th>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s, i) => (
                    <tr key={s.nim} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">{s.name}</td>
                      <td className="px-4 py-3 text-gray-600 font-mono">{s.nim}</td>
                      <td className="px-4 py-3">
                        {s.presenceAt ? (
                          <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
                            ✓ Hadir
                          </span>
                        ) : (
                          <span className="bg-red-100 text-red-600 text-xs font-medium px-2 py-1 rounded-full">
                            ✗ Belum
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(s.presenceAt)}</td>
                      <td className="px-4 py-3">
                        {s.presenceAt && (
                          <button
                            onClick={() => handleReset(s.nim)}
                            className="text-red-500 hover:text-red-700 text-xs underline"
                          >
                            Reset
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
