import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkNim } from '../api/sheets';

export default function StudentNIM() {
  const [nim, setNim] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nim.trim();
    if (!trimmed) return;

    setLoading(true);
    setError('');

    try {
      const result = await checkNim(trimmed);
      if (result.exists) {
        navigate('/student/scan', { state: { nim: trimmed, name: result.name } });
      } else {
        setError('NIM tidak terdaftar. Hubungi admin untuk mendaftarkan NIM kamu.');
      }
    } catch {
      setError('Gagal memeriksa NIM. Periksa koneksi internet dan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 flex flex-col items-center justify-center p-6">
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 text-gray-500 hover:text-gray-700"
      >
        ← Kembali
      </button>

      <div className="text-center mb-8">
        <div className="text-5xl mb-4">🎓</div>
        <h1 className="text-2xl font-bold text-gray-800">Absensi Mahasiswa</h1>
        <p className="text-gray-500 mt-1">Masukkan NIM kamu untuk melanjutkan</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              NIM (Nomor Induk Mahasiswa)
            </label>
            <input
              type="text"
              value={nim}
              onChange={e => { setNim(e.target.value); setError(''); }}
              className={`w-full border-2 rounded-xl px-4 py-3 text-lg font-mono focus:outline-none transition-colors ${
                error ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-blue-500'
              }`}
              placeholder="Contoh: 2021001"
              autoFocus
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !nim.trim()}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold py-3 rounded-xl text-lg transition-colors shadow-md"
          >
            {loading ? 'Memeriksa NIM...' : 'Lanjut Scan QR →'}
          </button>
        </form>
      </div>

      <p className="text-gray-400 text-xs mt-6 text-center max-w-xs">
        Setelah NIM terverifikasi, kamera akan terbuka untuk memindai QR code absensi
      </p>
    </div>
  );
}
