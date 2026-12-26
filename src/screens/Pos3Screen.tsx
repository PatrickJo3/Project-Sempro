import React, { useState } from 'react';
import { ArrowRight, Sparkles, Volume2 } from 'lucide-react';
import { HOLIDAY_CARDS } from '../data/religions';
import { HolidaySceneSvg } from '../components/Illustrations';
import { NarrationBox } from '../components/NarrationBox';
import { MatchActivity } from '../components/MatchActivity';
import { playClickSfx, playFanfareSfx, speakNarration } from '../utils/audio';

interface Pos3ScreenProps {
  audioEnabled: boolean;
  onCompletePost: () => void;
  onBackToMap: () => void;
}

export const Pos3Screen: React.FC<Pos3ScreenProps> = ({
  audioEnabled,
  onCompletePost,
  onBackToMap,
}) => {
  const [step, setStep] = useState<'story' | 'activity'>('story');
  const [activeId, setActiveId] = useState<string>(HOLIDAY_CARDS[0].id);
  const [activityDone, setActivityDone] = useState(false);

  const activeHoliday = HOLIDAY_CARDS.find((h) => h.id === activeId) ?? HOLIDAY_CARDS[0];

  if (step === 'story') {
    return (
      <div className="space-y-6 animate-pop">
        <NarrationBox
          text="Setiap agama memiliki hari besar yang dirayakan dengan penuh kebahagiaan bersama keluarga. Ketuk setiap kartu untuk mendengar cerita hari raya teman-teman!"
          audioEnabled={audioEnabled}
        />

        {/* Grid 6 Hari Besar Setara */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HOLIDAY_CARDS.map((card) => {
            const isSelected = activeId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  playClickSfx(audioEnabled);
                  setActiveId(card.id);
                  speakNarration(card.narration, audioEnabled);
                }}
                className={`rounded-3xl p-4 border-3 text-left transition active:scale-95 cursor-pointer flex items-center gap-4 ${
                  isSelected
                    ? `${card.accentBg} border-amber-500 shadow-md scale-[1.02]`
                    : 'bg-white border-slate-200 hover:border-amber-300 shadow-xs'
                }`}
              >
                <HolidaySceneSvg holidayId={card.id} className="w-22 h-18 shrink-0" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-600">
                    {card.religionName}
                  </span>
                  <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                    {card.holidayName}
                  </h2>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail Cerita Hari Besar */}
        <div className={`animate-pop rounded-3xl border-3 border-amber-300 p-6 ${activeHoliday.accentBg} flex flex-col sm:flex-row items-center gap-5`}>
          <HolidaySceneSvg holidayId={activeHoliday.id} className="w-36 h-28 shrink-0" />
          <div className="flex-1 space-y-2 text-center sm:text-left">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              {activeHoliday.holidayName} ({activeHoliday.religionName})
            </h3>
            <p className="text-lg text-slate-800 font-medium leading-relaxed">
              {activeHoliday.shortStory}
            </p>
            <button
              type="button"
              onClick={() => speakNarration(activeHoliday.narration, audioEnabled)}
              className="mt-2 min-h-12 px-5 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              <span>Dengarkan Cerita</span>
            </button>
          </div>
        </div>

        {/* Pertanyaan Refleksi Ringan */}
        <div className="bg-white rounded-3xl border-2 border-teal-200 p-5 text-center">
          <p className="text-lg font-bold text-teal-900">
            💬 Refleksi: Bagaimana perasaanmu saat merayakan hari bahagia bersama keluarga dan teman?
          </p>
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
            <span>Lanjut ke Aktivitas</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  // Layar 9: Pos 3 - Aktivitas Mencocokkan Hari Besar dengan Suasana Perayaan
  const activityCards = [
    HOLIDAY_CARDS[0], // Idulfitri
    HOLIDAY_CARDS[1], // Natal
    HOLIDAY_CARDS[3], // Nyepi
    HOLIDAY_CARDS[4], // Waisak
    HOLIDAY_CARDS[5], // Tahun Baru Imlek
  ];

  const sources = [
    activityCards[3],
    activityCards[0],
    activityCards[4],
    activityCards[2],
    activityCards[1],
  ].map((h) => ({
    id: `hol-${h.id}`,
    label: h.matchLabel,
    sublabel: `Hari besar umat ${h.religionName}`,
    targetId: h.id,
  }));

  const targets = activityCards.map((h) => ({
    id: h.id,
    title: h.sceneTitle,
    subtitle: h.sceneSubtitle,
    visual: <HolidaySceneSvg holidayId={h.id} className="w-28 h-22" />,
  }));

  return (
    <div className="space-y-6 animate-pop">
      <NarrationBox
        text="Ayo cocokkan nama hari besar keagamaan dengan gambar suasana perayaannya!"
        audioEnabled={audioEnabled}
      />

      <MatchActivity
        instruction="Pilih atau seret kartu nama hari besar ke gambar suasana perayaan yang tepat."
        sources={sources}
        targets={targets}
        audioEnabled={audioEnabled}
        onComplete={() => {
          setActivityDone(true);
          onCompletePost();
          playFanfareSfx(audioEnabled);
        }}
      />

      {activityDone && (
        <div className="animate-pop bg-amber-50 border-3 border-amber-300 rounded-3xl p-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200 text-amber-950 font-bold">
            <Sparkles className="w-5 h-5" />
            <span>Pesan & Refleksi Pos 3</span>
          </div>
          <p className="font-display text-2xl font-bold text-slate-900">
            “Mengucapkan selamat dan ikut berbahagia saat hari raya teman membuat persahabatan makin hangat!”
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                speakNarration(
                  'Mengucapkan selamat dan ikut berbahagia saat hari raya teman membuat persahabatan makin hangat!',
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
