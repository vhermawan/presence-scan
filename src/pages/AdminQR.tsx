import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { generateTodayToken } from '../utils/token';

export default function AdminQR() {
  const navigate = useNavigate();
  const token = generateTodayToken();
  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex flex-col items-center justify-center p-6">
      <button
        onClick={() => navigate('/admin/dashboard')}
        className="absolute top-6 left-6 text-white/80 hover:text-white flex items-center gap-1"
      >
        ← Kembali
      </button>

      <div className="text-center text-white mb-8">
        <div className="text-4xl mb-3">📋</div>
        <h1 className="text-3xl font-bold">QR Absensi</h1>
        <p className="text-blue-200 mt-1">{today}</p>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-2xl flex flex-col items-center gap-4">
        <QRCodeSVG
          value={token}
          size={250}
          level="H"
          includeMargin={true}
        />
        <p className="text-gray-500 text-sm text-center max-w-xs">
          Tunjukkan QR ini kepada mahasiswa untuk melakukan absensi
        </p>
        <div className="bg-gray-100 rounded-lg px-4 py-2 text-xs font-mono text-gray-500 break-all text-center">
          {token}
        </div>
      </div>

      <p className="text-blue-200 text-sm mt-6 text-center">
        QR berlaku untuk hari ini saja
      </p>
    </div>
  );
}
