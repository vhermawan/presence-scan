import { useLocation, useNavigate } from 'react-router-dom';
import type { PresenceResult } from '../types';

export default function PresenceResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state as PresenceResult | null;

  if (!result) {
    navigate('/');
    return null;
  }

  if (result.success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex flex-col items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-sm w-full">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-2xl font-bold text-green-700 mb-2">Absen Berhasil!</h1>
          {result.student && (
            <div className="bg-green-50 rounded-xl p-4 my-4">
              <p className="text-gray-700 font-semibold">{result.student.name}</p>
              <p className="text-gray-500 text-sm font-mono">{result.student.nim}</p>
            </div>
          )}
          <p className="text-gray-500 text-sm mb-6">
            Kehadiran kamu telah tercatat. Terima kasih!
          </p>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Selesai
          </button>
        </div>
      </div>
    );
  }

  if (result.alreadyPresent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-amber-100 flex flex-col items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-sm w-full">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-amber-600 mb-2">Sudah Absen</h1>
          <p className="text-gray-500 text-sm mb-6">
            Kamu sudah melakukan absensi hari ini. Tidak dapat absen dua kali.
          </p>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-rose-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-sm w-full">
        <div className="text-6xl mb-4">❌</div>
        <h1 className="text-2xl font-bold text-red-600 mb-2">Absen Gagal</h1>
        <p className="text-gray-500 text-sm mb-6">
          {result.error || 'Terjadi kesalahan. Silakan coba lagi.'}
        </p>
        <button
          onClick={() => navigate('/student')}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          Coba Lagi
        </button>
      </div>
    </div>
  );
}
