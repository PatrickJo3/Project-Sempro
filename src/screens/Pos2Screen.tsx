import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { WORSHIP_PLACES, type WorshipPlaceId } from '../data/religions';
import { WorshipPlaceSvg } from '../components/Illustrations';
import { NarrationBox } from '../components/NarrationBox';
import { MatchActivity } from '../components/MatchActivity';
import { playClickSfx, playFanfareSfx, speakNarration } from '../utils/audio';

interface Pos2ScreenProps {
  audioEnabled: boolean;
  onCompletePost: () => void;
  onBackToMap: () => void;
}

export const Pos2Screen: React.FC<Pos2ScreenProps> = ({
  audioEnabled,
  onCompletePost,
  onBackToMap,
}) => {
  const [step, setStep] = useState<'explore' | 'activity'>('explore');
  const [selectedId, setSelectedId] = useState<WorshipPlaceId>('masjid');
  const [visitedIds, setVisitedIds] = useState<Set<WorshipPlaceId>>(new Set(['masjid']));
  const [activityDone, setActivityDone] = useState(false);

  const activePlace = WORSHIP_PLACES.find((p) => p.id === selectedId) ?? WORSHIP_PLACES[0];

  if (step === 'explore') {
    return (
      <div className="space-y-6 animate-pop">
        <NarrationBox
          text="Sekarang kita berjalan-jalan melihat lima rumah ibadah di Indonesia! Ketuk setiap rumah ibadah untuk mendengar nama dan kegiatan di dalamnya."
          audioEnabled={audioEnabled}
        />

        {/* Deretan 5 Rumah Ibadah Seimbang */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {WORSHIP_PLACES.map((place) => {
            const isSelected = selectedId === place.id;
            const isVisited = visitedIds.has(place.id);

            return (
              <button
                key={place.id}
                type="button"
                onClick={() => {
                  playClickSfx(audioEnabled);
                  setSelectedId(place.id);
                  setVisitedIds((prev) => new Set(prev).add(place.id));
                  speakNarration(place.narration, audioEnabled);
                }}
                className={`rounded-3xl p-3 bg-white border-3 flex flex-col items-center gap-2 transition active:scale-95 cursor-pointer relative ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50/60 shadow-md scale-[1.03]'
                    : 'border-slate-200 hover:border-blue-300 shadow-xs'
                }`}
              >
                {isVisited && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 absolute top-2.5 right-2.5" />
                )}
                <WorshipPlaceSvg placeId={place.id} className="w-28 h-22" />
                <span className="font-display font-bold text-base sm:text-lg text-slate-900 text-center">
                  {place.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Kartu Detail Rumah Ibadah Terpilih */}
        <div
          className={`animate-pop rounded-3xl border-3 p-6 flex flex-col md:flex-row items-center gap-6 ${activePlace.accentBg} ${activePlace.accentBorder}`}
        >
          <WorshipPlaceSvg placeId={activePlace.id} className="w-52 h-40 shrink-0" />
          <div className="flex-1 space-y-2 text-center md:text-left">
            <span className="inline-block text-sm font-bold px-3 py-1 rounded-full bg-white text-slate-800 shadow-xs">
              {activePlace.subtitle}
            </span>
            <h2 className="font-display text-3xl font-bold text-slate-900">{activePlace.name}</h2>
            <p className="text-lg sm:text-xl text-slate-800 font-medium leading-relaxed">
              {activePlace.shortDescription}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => speakNarration(activePlace.narration, audioEnabled)}
                className="min-h-12 px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
                <span>Dengarkan Penjelasan {activePlace.name}</span>
              </button>
            </div>
          </div>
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

  // Layar 7: Pos 2 - Aktivitas Mencocokkan Kegiatan ke Rumah Ibadah
  const sources = [
    WORSHIP_PLACES[2],
    WORSHIP_PLACES[0],
    WORSHIP_PLACES[4],
    WORSHIP_PLACES[1],
    WORSHIP_PLACES[3],
  ].map((p) => ({
    id: `act-${p.id}`,
    label: p.activityLabel,
    sublabel: p.activityDetail,
    targetId: p.id,
  }));

  const targets = WORSHIP_PLACES.map((p) => ({
    id: p.id,
    title: p.name,
    visual: <WorshipPlaceSvg placeId={p.id} className="w-32 h-24" />,
  }));

  return (
    <div className="space-y-6 animate-pop">
      <NarrationBox
        text="Ayo pasangkan kegiatan ibadah di sebelah kiri ke rumah ibadah yang sesuai!"
        audioEnabled={audioEnabled}
      />

      <MatchActivity
        instruction="Pilih atau seret kartu kegiatan ke rumah ibadah yang sesuai."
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
            <span>Pesan & Refleksi Pos 2</span>
          </div>
          <p className="font-display text-2xl font-bold text-slate-900">
            “Mari kita selalu menjaga ketenangan dan kebersihan di dekat setiap rumah ibadah.”
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                speakNarration(
                  'Mari kita selalu menjaga ketenangan dan kebersihan di dekat setiap rumah ibadah.',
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
