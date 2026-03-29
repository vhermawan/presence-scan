import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-6">
      <div className="text-center mb-10">
        <div className="text-5xl mb-4">📋</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Sistem Absensi</h1>
        <p className="text-gray-500">Pilih mode untuk melanjutkan</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <button
          onClick={() => navigate('/student')}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-5 px-6 rounded-2xl shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 flex flex-col items-center gap-2"
        >
          <span className="text-3xl">🎓</span>
          <span className="text-lg">Mahasiswa</span>
          <span className="text-blue-200 text-sm">Absen kehadiran</span>
        </button>

        <button
          onClick={() => navigate('/admin/login')}
          className="flex-1 bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-5 px-6 rounded-2xl shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 flex flex-col items-center gap-2"
        >
          <span className="text-3xl">👨‍💼</span>
          <span className="text-lg">Admin</span>
          <span className="text-indigo-300 text-sm">Kelola data mahasiswa</span>
        </button>
      </div>
    </div>
  );
}
