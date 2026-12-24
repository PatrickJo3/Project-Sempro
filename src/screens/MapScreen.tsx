import React, { useState } from 'react';
import { Award, BookOpen, Check, HelpCircle, HeartHandshake, Landmark, PartyPopper, RotateCcw, Star, Users } from 'lucide-react';
import { MAP_POSTS } from '../data/posts';
import type { PostKey } from '../store/progress';
import { NarrationBox } from '../components/NarrationBox';
import { playClickSfx } from '../utils/audio';

interface MapScreenProps {
  completedPosts: Record<PostKey, boolean>;
  audioEnabled: boolean;
  onSelectPost: (postId: PostKey) => void;
  onOpenReward: () => void;
  onOpenTeacherGuide: () => void;
  onResetProgress: () => void;
}

// Koordinat zig-zag sesuai Gambar 2.2 (Sketsa Tampilan Peta Penjelajahan)
const POS_COORDS: Record<PostKey, { left: string; top: string }> = {
  pos1: { left: '26%', top: '13%' },
  pos2: { left: '74%', top: '28%' },
  pos3: { left: '27%', top: '48%' },
  pos4: { left: '73%', top: '64%' },
  pos5: { left: '50%', top: '83%' },
};

const POS_ICONS: Record<PostKey, React.ReactNode> = {
  pos1: <Users className="w-5 h-5 text-amber-800" />,
  pos2: <Landmark className="w-5 h-5 text-amber-800" />,
  pos3: <PartyPopper className="w-5 h-5 text-amber-800" />,
  pos4: <HeartHandshake className="w-5 h-5 text-amber-800" />,
  pos5: <HelpCircle className="w-5 h-5 text-amber-800" />,
};

export const MapScreen: React.FC<MapScreenProps> = ({
  completedPosts,
  audioEnabled,
  onSelectPost,
  onOpenReward,
  onOpenTeacherGuide,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const completedCount = Object.values(completedPosts).filter(Boolean).length;
  const allCompleted = completedCount === 5;

  return (
    <div className="space-y-6 animate-pop">
      <NarrationBox
        text={
          allCompleted
            ? 'Wah, hebat sekali! Kamu sudah menyelesaikan semua pos! Yuk ketuk tombol Ambil Lencana di bawah!'
            : 'Pilih satu pos di peta untuk kamu kunjungi. Kamu bebas memilih urutan pos yang kamu suka!'
        }
        audioEnabled={audioEnabled}
      />

      {/* Kanvas Peta Penjelajahan Vertikal Zig-Zag (sesuai Gambar 2.2 & Tabel 2.9) */}
      <div className="relative w-full max-w-2xl mx-auto h-[720px] sm:h-[780px] bg-[#FFFDF4] rounded-[2rem] border-4 border-amber-700/80 shadow-lg overflow-hidden">
        {/* Latar peta lembut & dekorasi minimal (prinsip koherensi) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* Bukit/pulau lembut di latar belakang */}
          <ellipse cx="18" cy="18" rx="22" ry="12" fill="#ECFDF5" opacity="0.85" />
          <ellipse cx="82" cy="34" rx="22" ry="13" fill="#EFF6FF" opacity="0.85" />
          <ellipse cx="22" cy="54" rx="24" ry="13" fill="#FEF3C7" opacity="0.55" />
          <ellipse cx="78" cy="70" rx="22" ry="12" fill="#ECFDF5" opacity="0.85" />
          <ellipse cx="50" cy="88" rx="28" ry="11" fill="#F5F3FF" opacity="0.8" />

          {/* Garis jalur putus-putus penunjuk jalur Pos 1 -> 2 -> 3 -> 4 -> 5 */}
          <path
            d="M 26 13 C 52 13, 74 16, 74 28 C 74 40, 27 36, 27 48 C 27 60, 73 52, 73 64 C 73 76, 50 74, 50 83"
            fill="none"
            stroke="#C27803"
            strokeWidth="3.5"
            strokeDasharray="8 8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity="0.55"
          />
        </svg>

        {/* 5 Pos Bernomor Oval + Bintang di Bawahnya */}
        {MAP_POSTS.map((post) => {
          const done = completedPosts[post.id];
          const coords = POS_COORDS[post.id];

          return (
            <button
              key={post.id}
              type="button"
              onClick={() => {
                playClickSfx(audioEnabled);
                onSelectPost(post.id);
              }}
              style={{ left: coords.left, top: coords.top }}
              aria-label={`Pos ${post.number}: ${post.title}${done ? ' (sudah selesai)' : ''}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center focus:outline-none cursor-pointer"
            >
              {/* Oval Bernomor sesuai Gambar 2.2 */}
              <div
                className={`relative w-22 h-26 sm:w-26 sm:h-30 rounded-[50%] border-[3.5px] flex flex-col items-center justify-center gap-0.5 transition duration-200 group-hover:scale-108 group-active:scale-95 shadow-md ${
                  done
                    ? 'bg-amber-100 border-amber-600 ring-4 ring-amber-300/60'
                    : 'bg-[#FEF6E4] border-[#B4690E] group-hover:bg-amber-100/90'
                }`}
              >
                {done && (
                  <span className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-emerald-500 border-2 border-white text-white flex items-center justify-center shadow-xs">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                )}
                <div className="opacity-85">{POS_ICONS[post.id]}</div>
                <span className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-none">
                  {post.number}
                </span>
              </div>

              {/* Bintang Kosong / Berwarna tepat di bawah setiap pos */}
              <div className="mt-1.5 flex items-center justify-center">
                <Star
                  className={`w-7 h-7 sm:w-8 sm:h-8 transition ${
                    done
                      ? 'fill-amber-400 text-amber-500 scale-110 drop-shadow-xs'
                      : 'fill-slate-300/80 text-slate-400'
                  }`}
                />
              </div>

              {/* Label Nama Pos yang Rapi & Jelas */}
              <span className="mt-1 px-3 py-0.5 rounded-full bg-white/95 border border-amber-300/90 shadow-xs font-display font-bold text-xs sm:text-sm text-slate-800 whitespace-nowrap max-w-[165px] sm:max-w-[200px] truncate">
                {post.title}
              </span>
            </button>
          );
        })}

        {/* Keterangan Bawah di Dalam Kanvas Peta (sesuai Gambar 2.2) */}
        <div className="absolute bottom-3.5 inset-x-0 text-center z-10 pointer-events-none px-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/90 border border-amber-200 text-slate-800 font-bold text-sm sm:text-base shadow-xs">
            Ketuk pos untuk menjelajah
          </span>
        </div>
      </div>

      {/* Kartu Kemajuan & Tombol Lencana */}
      <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-3xl border-2 border-amber-200 p-5 shadow-xs">
        <div className="text-center sm:text-left">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Kemajuan Penjelajahanmu: {completedCount} dari 5 Bintang
          </h3>
          <p className="text-slate-600 text-base">
            {allCompleted
              ? 'Semua bintang sudah terkumpul! Saatnya mengambil Lencana Penjelajah Harmoni.'
              : 'Selesaikan seluruh pos untuk membuka Lencana "Penjelajah Harmoni".'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playClickSfx(audioEnabled);
            onOpenReward();
          }}
          className={`min-h-14 px-6 py-3 rounded-2xl font-display font-bold text-lg flex items-center gap-2 shrink-0 transition active:scale-95 cursor-pointer border-b-4 ${
            allCompleted
              ? 'bg-amber-400 hover:bg-amber-500 border-amber-600 text-slate-900 shadow-md'
              : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700'
          }`}
        >
          <Award className="w-6 h-6" />
          <span>{allCompleted ? 'Ambil Lencana!' : 'Lihat Penghargaan'}</span>
        </button>
      </div>

      {/* Bar Bawah: Panduan Guru & Reset Progres */}
      <div className="max-w-2xl mx-auto flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={() => {
            playClickSfx(audioEnabled);
            onOpenTeacherGuide();
          }}
          className="px-4 py-2.5 rounded-2xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
        >
          <BookOpen className="w-5 h-5" />
          <span>Panduan Guru</span>
        </button>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Mulai Ulang Progres</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-300 rounded-2xl px-3 py-2">
            <span className="text-sm font-bold text-amber-900">Hapus bintang di perangkat ini?</span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="px-3 py-1 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm cursor-pointer"
            >
              Ya, Ulangi
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold text-sm cursor-pointer"
            >
              Batal
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
