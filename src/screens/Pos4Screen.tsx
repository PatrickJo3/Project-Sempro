import React, { useState } from 'react';
import { ArrowRight, Play, Sparkles, Volume2 } from 'lucide-react';
import { RESPECT_SCENARIOS } from '../data/posts';
import { RespectStorySvg } from '../components/Illustrations';
import { NarrationBox } from '../components/NarrationBox';
import { FeedbackBanner } from '../components/FeedbackBanner';
import { playClickSfx, playFanfareSfx, playRetrySfx, playSuccessSfx, speakNarration } from '../utils/audio';

interface Pos4ScreenProps {
  audioEnabled: boolean;
  onCompletePost: () => void;
  onBackToMap: () => void;
}

const STORY_TEXT =
  'Suatu sore, Alya dan Beni sedang mengerjakan tugas sekolah bersama. Saat waktu beribadah tiba, Alya meminta izin sebentar untuk beribadah. Beni tersenyum dan menunggu dengan tenang sambil merapikan buku agar Alya bisa beribadah dengan nyaman.';

export const Pos4Screen: React.FC<Pos4ScreenProps> = ({
  audioEnabled,
  onCompletePost,
  onBackToMap,
}) => {
  const [step, setStep] = useState<'story' | 'activity'>('story');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'retry'; message: string } | null>(null);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [allDone, setAllDone] = useState(false);

  if (step === 'story') {
    return (
      <div className="space-y-6 animate-pop">
        <NarrationBox
          text="Yuk simak cerita tentang dua teman berbeda agama yang saling menghormati di sekolah!"
          audioEnabled={audioEnabled}
        />

        <div className="bg-white rounded-[2rem] border-3 border-emerald-200 p-6 sm:p-8 shadow-sm flex flex-col items-center gap-6 text-center">
          <RespectStorySvg className="w-full max-w-lg h-48" />
          <p className="text-xl sm:text-2xl font-semibold text-slate-800 leading-relaxed max-w-2xl">
            {STORY_TEXT}
          </p>
          <button
            type="button"
            onClick={() => speakNarration(STORY_TEXT, audioEnabled)}
            className="min-h-13 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Putar Cerita</span>
          </button>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => {
              playClickSfx(audioEnabled);
              setStep('activity');
            }}
            className="min-h-15 px-8 py-3.5 rounded-3xl bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-display font-bold text-xl shadow-md flex items-center gap-2.5 cursor-pointer border-b-4 border-orange-700"
          >
            <span>Lanjut Pilih Tindakan</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Layar 11: Pos 4 - Pilih Tindakan Menghormati
  const current = RESPECT_SCENARIOS[scenarioIdx];

  const handleChoose = (option: (typeof current.options)[number]) => {
    if (solvedCurrent) return;
    if (option.isRespectful) {
      playSuccessSfx(audioEnabled);
      setFeedback({ type: 'success', message: option.feedback });
      speakNarration(option.feedback, audioEnabled);
      setSolvedCurrent(true);

      if (scenarioIdx === RESPECT_SCENARIOS.length - 1) {
        setAllDone(true);
        onCompletePost();
        playFanfareSfx(audioEnabled);
      }
    } else {
      playRetrySfx(audioEnabled);
      setFeedback({ type: 'retry', message: option.feedback });
      speakNarration(option.feedback, audioEnabled);
    }
  };

  return (
    <div className="space-y-6 animate-pop">
      <div className="flex items-center justify-between bg-emerald-50 border-2 border-emerald-200 rounded-2xl px-5 py-3">
        <span className="font-display font-bold text-emerald-900 text-lg">
          Situasi {scenarioIdx + 1} dari {RESPECT_SCENARIOS.length}
        </span>
        <button
          type="button"
          onClick={() => speakNarration(current.narration, audioEnabled)}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
        >
          <Volume2 className="w-5 h-5" />
          <span>Bacakan Situasi</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border-3 border-slate-200 p-6 text-center shadow-xs">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
          {current.situation}
        </h2>
      </div>

      {feedback && <FeedbackBanner type={feedback.type} message={feedback.message} />}

      {/* 3 Pilihan Tindakan Bergambar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {current.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            disabled={solvedCurrent && !opt.isRespectful}
            onClick={() => handleChoose(opt)}
            className={`rounded-3xl p-6 border-3 text-center flex flex-col items-center gap-4 transition active:scale-95 ${
              solvedCurrent && opt.isRespectful
                ? 'bg-emerald-50 border-emerald-500 shadow-md scale-[1.02]'
                : solvedCurrent
                  ? 'bg-slate-50 border-slate-200 opacity-50 cursor-default'
                  : 'bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 shadow-xs cursor-pointer'
            }`}
          >
            <div className="w-20 h-20 rounded-full bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-4xl">
              {opt.emoji}
            </div>
            <p className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {opt.label}
            </p>
          </button>
        ))}
      </div>

      {/* Tombol Lanjut Situasi Berikutnya */}
      {solvedCurrent && !allDone && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => {
              playClickSfx(audioEnabled);
              setScenarioIdx((i) => i + 1);
              setFeedback(null);
              setSolvedCurrent(false);
            }}
            className="min-h-14 px-8 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-display font-bold text-xl flex items-center gap-2 cursor-pointer border-b-4 border-blue-800"
          >
            <span>Situasi Berikutnya</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Pesan Refleksi Pos 4 */}
      {allDone && (
        <div className="animate-pop bg-amber-50 border-3 border-amber-300 rounded-3xl p-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200 text-amber-950 font-bold">
            <Sparkles className="w-5 h-5" />
            <span>Pesan & Refleksi Pos 4</span>
          </div>
          <p className="font-display text-2xl font-bold text-slate-900">
            “Tidak mengganggu teman beribadah dan tetap bekerja sama adalah tanda anak Indonesia yang saling menghormati!”
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                speakNarration(
                  'Tidak mengganggu teman beribadah dan tetap bekerja sama adalah tanda anak Indonesia yang saling menghormati!',
                  audioEnabled
                )
              }
              className="min-h-14 px-6 py-3 rounded-2xl bg-sky-100 hover:bg-sky-200 border border-sky-300 text-sky-900 font-bold text-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              <span>Dengar Pesan</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSfx(audioEnabled);
                onBackToMap();
              }}
              className="min-h-14 px-8 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-display font-bold text-xl cursor-pointer border-b-4 border-teal-800"
            >
              ⭐ Kembali ke Peta
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
