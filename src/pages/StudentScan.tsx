import { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import jsQR from 'jsqr';
import { markPresence } from '../api/sheets';
import type { PresenceResult } from '../types';

export default function StudentScan() {
  const navigate = useNavigate();
  const location = useLocation();
  const nim = (location.state as { nim?: string })?.nim;

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationRef = useRef<number>(0);

  const [status, setStatus] = useState<'scanning' | 'processing' | 'error'>('scanning');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!nim) {
      navigate('/student');
      return;
    }
    startCamera();
    return () => stopCamera();
  }, [nim]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        videoRef.current.onloadedmetadata = () => scan();
      }
    } catch {
      setStatus('error');
      setErrorMsg('Tidak dapat mengakses kamera. Pastikan kamu memberi izin kamera.');
    }
  };

  const stopCamera = () => {
    cancelAnimationFrame(animationRef.current);
    streamRef.current?.getTracks().forEach(t => t.stop());
  };

  const scan = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState !== video.HAVE_ENOUGH_DATA) {
      animationRef.current = requestAnimationFrame(scan);
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height);

    if (code) {
      handleScan(code.data);
    } else {
      animationRef.current = requestAnimationFrame(scan);
    }
  };

  const handleScan = async (token: string) => {
    stopCamera();
    setStatus('processing');
    try {
      const result: PresenceResult = await markPresence(nim!, token);
      navigate('/student/result', { state: result });
    } catch (e) {
      setStatus('error');
      setErrorMsg((e as Error).message || 'Terjadi kesalahan. Coba lagi.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6">
      <button
        onClick={() => { stopCamera(); navigate('/student'); }}
        className="absolute top-6 left-6 text-gray-400 hover:text-white"
      >
        ← Kembali
      </button>

      <div className="text-center text-white mb-6">
        <h1 className="text-xl font-bold">Scan QR Absensi</h1>
        <p className="text-gray-400 text-sm mt-1">NIM: <span className="font-mono text-blue-400">{nim}</span></p>
      </div>

      {status === 'scanning' && (
        <div className="relative">
          <video
            ref={videoRef}
            className="rounded-2xl w-full max-w-sm"
            playsInline
            muted
          />
          <canvas ref={canvasRef} className="hidden" />
          {/* Scan overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-56 h-56 border-4 border-blue-400 rounded-2xl relative">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-400 rounded-tl-lg -translate-x-1 -translate-y-1" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-400 rounded-tr-lg translate-x-1 -translate-y-1" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-400 rounded-bl-lg -translate-x-1 translate-y-1" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-400 rounded-br-lg translate-x-1 translate-y-1" />
            </div>
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">
            Arahkan kamera ke QR code absensi
          </p>
        </div>
      )}

      {status === 'processing' && (
        <div className="text-center">
          <div className="text-5xl mb-4 animate-spin">⏳</div>
          <p className="text-white text-lg">Memproses absensi...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="text-center max-w-sm">
          <div className="text-5xl mb-4">❌</div>
          <p className="text-white text-lg mb-2">Gagal</p>
          <p className="text-gray-400 text-sm mb-6">{errorMsg}</p>
          <button
            onClick={() => { setStatus('scanning'); startCamera(); }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl"
          >
            Coba Lagi
          </button>
        </div>
      )}
    </div>
  );
}
