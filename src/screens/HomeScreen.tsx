import React from 'react';
import { BookOpen, Compass, HelpCircle, Volume2, VolumeX } from 'lucide-react';
import { GuideCharacterSvg } from '../components/Illustrations';
import { playClickSfx, speakNarration } from '../utils/audio';

interface HomeScreenProps {
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onStart: () => void;
  onGuide: () => void;
  onTeacherGuide: () => void;
}

const GREETING_NARRATION =
  'Halo, teman-teman! Selamat datang di Jelajah Harmoni. Aku Nara, pemandumu hari ini. Ayo kita menjelajahi keberagaman agama di Indonesia bersama-sama!';

export const HomeScreen: React.FC<HomeScreenProps> = ({
  audioEnabled,
  onToggleAudio,
  onStart,
  onGuide,
  onTeacherGuide,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-[#FFFBF2] to-amber-50 flex flex-col items-center justify-between p-4 sm:p-8 relative overflow-hidden">
      {/* Dekorasi awan & peta lembut (tidak mengganggu teks) */}
      <div className="pointer-events-none absolute -top-12 -left-12 w-56 h-56 rounded-full bg-teal-200/35 blur-2xl" />
      <div className="pointer-events-none absolute top-24 -right-12 w-64 h-64 rounded-full bg-amber-200/40 blur-2xl" />

      {/* Top utility bar: Audio & Panduan Guru */}
      <div className="w-full max-w-4xl flex items-center justify-between z-10">
        <button
          type="button"
          onClick={() => {
            playClickSfx(audioEnabled);
            onTeacherGuide();
          }}
          className="min-h-12 px-4 py-2 rounded-2xl bg-white/90 hover:bg-white border-2 border-teal-200 text-teal-900 font-bold text-sm sm:text-base flex items-center gap-2 shadow-xs transition active:scale-95 cursor-pointer"
        >
          <BookOpen className="w-5 h-5 text-teal-600" />
          <span>Panduan Guru</span>
        </button>

        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={audioEnabled ? 'Matikan suara' : 'Nyalakan suara'}
          className={`min-h-12 px-4 py-2 rounded-2xl border-2 font-bold text-sm sm:text-base flex items-center gap-2 shadow-xs transition active:scale-95 cursor-pointer ${
            audioEnabled
              ? 'bg-white/90 border-blue-200 text-blue-900 hover:bg-white'
              : 'bg-slate-100 border-slate-300 text-slate-600'
          }`}
        >
          {audioEnabled ? <Volume2 className="w-5 h-5 text-blue-600" /> : <VolumeX className="w-5 h-5" />}
          <span>{audioEnabled ? 'Suara Aktif' : 'Suara Mati'}</span>
        </button>
      </div>

      {/* Konten Utama Beranda */}
      <div className="w-full max-w-3xl bg-white/90 backdrop-blur rounded-[2.2rem] border-4 border-amber-200 shadow-xl p-6 sm:p-10 text-center space-y-6 z-10 my-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-100 text-teal-900 font-bold text-sm sm:text-base">
          <span>Pendidikan Pancasila • Kelas III SD</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-bold text-teal-900 tracking-tight">
          Jelajah Harmoni
        </h1>
        <p className="text-lg sm:text-xl text-slate-700 font-semibold max-w-xl mx-auto">
          Petualangan seru mengenal keberagaman agama, rumah ibadah, hari besar, dan sikap saling menghormati di Indonesia!
        </p>

        {/* Karakter Pemandu + Tombol Sapaan */}
        <div className="flex flex-col items-center gap-3 py-2">
          <div className="animate-float">
            <GuideCharacterSvg className="w-36 h-36 sm:w-44 sm:h-44" />
          </div>
          <button
            type="button"
            onClick={() => speakNarration(GREETING_NARRATION, audioEnabled)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-base transition active:scale-95 cursor-pointer border border-sky-300"
          >
            <Volume2 className="w-5 h-5 text-sky-700" />
            <span>Dengar Sapaan Nara</span>
          </button>
        </div>

        {/* Tombol Aksi Besar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => {
              playClickSfx(audioEnabled);
              onStart();
            }}
            className="w-full sm:w-auto min-h-16 px-8 py-4 rounded-3xl bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-display font-bold text-2xl shadow-lg shadow-orange-200 flex items-center justify-center gap-3 transition cursor-pointer border-b-4 border-orange-700"
          >
            <Compass className="w-8 h-8" />
            <span>Mulai Menjelajah</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSfx(audioEnabled);
              onGuide();
            }}
            className="w-full sm:w-auto min-h-16 px-7 py-4 rounded-3xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-display font-bold text-xl shadow-md flex items-center justify-center gap-2.5 transition cursor-pointer border-b-4 border-blue-800"
          >
            <HelpCircle className="w-7 h-7" />
            <span>Petunjuk</span>
          </button>
        </div>
      </div>

      {/* Footer keamanan anak */}
      <p className="text-sm text-slate-600 text-center z-10 font-medium">
        Ruang belajar aman untuk anak • Tanpa iklan • Tanpa pengumpulan data pribadi
      </p>
    </div>
  );
};
