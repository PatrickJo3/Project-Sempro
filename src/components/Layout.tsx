import React from 'react';
import { ArrowLeft, Home, Star, Volume2, VolumeX } from 'lucide-react';
import { playClickSfx } from '../utils/audio';

interface LayoutProps {
  title: string;
  starCount: number;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onBack: () => void;
  onHome: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  title,
  starCount,
  audioEnabled,
  onToggleAudio,
  onBack,
  onHome,
  children,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF2] text-[#1E293B]">
      {/* Sticky Header Konsisten (WCAG 2.2: posisi tombol selalu sama) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b-2 border-amber-200 shadow-xs">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-18 flex items-center justify-between gap-2">
          {/* Kiri: Tombol Kembali & Beranda */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClickSfx(audioEnabled);
                onBack();
              }}
              aria-label="Kembali ke halaman sebelumnya"
              className="min-w-12 h-12 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <ArrowLeft className="w-6 h-6" />
              <span className="hidden sm:inline text-base">Kembali</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSfx(audioEnabled);
                onHome();
              }}
              aria-label="Kembali ke Beranda"
              className="min-w-12 h-12 px-3 rounded-2xl bg-teal-50 hover:bg-teal-100 active:scale-95 text-teal-800 font-bold flex items-center justify-center gap-1.5 border border-teal-200 transition cursor-pointer"
            >
              <Home className="w-6 h-6" />
              <span className="hidden sm:inline text-base">Beranda</span>
            </button>
          </div>

          {/* Tengah: Judul Layar */}
          <h1 className="font-display text-lg sm:text-2xl font-bold text-teal-900 text-center truncate px-1">
            {title}
          </h1>

          {/* Kanan: Indikator Bintang & Toggle Audio */}
          <div className="flex items-center gap-2">
            <div
              className="h-12 px-3 rounded-2xl bg-amber-50 border-2 border-amber-300 flex items-center gap-1.5 font-display font-bold text-amber-800"
              aria-label={`Bintang terkumpul ${starCount} dari 5`}
            >
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              <span className="text-base sm:text-lg">{starCount}/5</span>
            </div>
            <button
              type="button"
              onClick={onToggleAudio}
              aria-label={audioEnabled ? 'Matikan suara narasi' : 'Nyalakan suara narasi'}
              className={`min-w-12 h-12 px-3 rounded-2xl font-bold flex items-center justify-center transition active:scale-95 cursor-pointer border-2 ${
                audioEnabled
                  ? 'bg-blue-50 border-blue-300 text-blue-800 hover:bg-blue-100'
                  : 'bg-slate-100 border-slate-300 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {audioEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>
    </div>
  );
};
