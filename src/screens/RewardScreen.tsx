import React from 'react';
import { Home, Map, Star, Volume2 } from 'lucide-react';
import type { PostKey } from '../store/progress';
import { HarmoniBadgeSvg } from '../components/Illustrations';
import { playClickSfx, speakNarration } from '../utils/audio';

interface RewardScreenProps {
  completedPosts: Record<PostKey, boolean>;
  audioEnabled: boolean;
  onBackToMap: () => void;
  onFinish: () => void;
}

export const RewardScreen: React.FC<RewardScreenProps> = ({
  completedPosts,
  audioEnabled,
  onBackToMap,
  onFinish,
}) => {
  const starCount = Object.values(completedPosts).filter(Boolean).length;
  const allCompleted = starCount === 5;

  const closingMessage = allCompleted
    ? 'Selamat, Penjelajah Harmoni! Kamu telah mengunjungi semua pos dan mengenal keberagaman agama di Indonesia. Mari kita selalu hidup rukun dan saling menghormati!'
    : `Kamu sudah mengumpulkan ${starCount} dari 5 bintang! Ayo kunjungi pos lainnya di peta agar semua bintang terkumpul dan Lencana Penjelajah Harmoni terbuka penuh!`;

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] border-4 border-amber-300 shadow-xl p-6 sm:p-10 text-center space-y-6 animate-pop">
      <div className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-bold text-base">
        {allCompleted ? '🏆 Penghargaan Penjelajahan' : '🌟 Kemajuan Penjelajahan'}
      </div>

      <h2 className="font-display text-3xl sm:text-5xl font-bold text-teal-900">
        {allCompleted ? 'Lencana "Penjelajah Harmoni"' : 'Terus Semangat Menjelajah!'}
      </h2>

      {/* Lencana */}
      <div className="flex justify-center py-2">
        <div className={allCompleted ? 'animate-float' : 'opacity-60 grayscale'}>
          <HarmoniBadgeSvg className="w-44 h-44 sm:w-52 sm:h-52" />
        </div>
      </div>

      {/* 5 Bintang dari 5 Pos */}
      <div className="flex items-center justify-center gap-3">
        {(['pos1', 'pos2', 'pos3', 'pos4', 'pos5'] as PostKey[]).map((key, idx) => {
          const earned = completedPosts[key];
          return (
            <div key={key} className="flex flex-col items-center gap-1">
              <Star
                className={`w-10 h-10 sm:w-12 sm:h-12 transition ${
                  earned ? 'fill-amber-400 text-amber-500 scale-110' : 'fill-slate-100 text-slate-300'
                }`}
              />
              <span className="text-xs font-bold text-slate-600">Pos {idx + 1}</span>
            </div>
          );
        })}
      </div>

      <p className="text-xl text-slate-800 font-semibold leading-relaxed max-w-xl mx-auto">
        {closingMessage}
      </p>

      <div>
        <button
          type="button"
          onClick={() => speakNarration(closingMessage, audioEnabled)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-base cursor-pointer border border-sky-300"
        >
          <Volume2 className="w-5 h-5" />
          <span>Dengarkan Pesan Penutup</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
        <button
          type="button"
          onClick={() => {
            playClickSfx(audioEnabled);
            onBackToMap();
          }}
          className="w-full sm:w-auto min-h-14 px-7 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-display font-bold text-xl flex items-center justify-center gap-2 cursor-pointer border-b-4 border-teal-800"
        >
          <Map className="w-6 h-6" />
          <span>Kembali ke Peta</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playClickSfx(audioEnabled);
            onFinish();
          }}
          className="w-full sm:w-auto min-h-14 px-7 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-xl flex items-center justify-center gap-2 cursor-pointer border-b-4 border-orange-700"
        >
          <Home className="w-6 h-6" />
          <span>Selesai</span>
        </button>
      </div>
    </div>
  );
};
