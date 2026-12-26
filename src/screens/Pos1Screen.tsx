import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { RELIGIONS, WORSHIP_PLACES } from '../data/religions';
import { FriendAvatarSvg, WorshipPlaceSvg } from '../components/Illustrations';
import { NarrationBox } from '../components/NarrationBox';
import { MatchActivity } from '../components/MatchActivity';
import { playClickSfx, playFanfareSfx, speakNarration } from '../utils/audio';

interface Pos1ScreenProps {
  audioEnabled: boolean;
  onCompletePost: () => void;
  onBackToMap: () => void;
}

export const Pos1Screen: React.FC<Pos1ScreenProps> = ({
  audioEnabled,
  onCompletePost,
  onBackToMap,
}) => {
  const [step, setStep] = useState<'story' | 'activity'>('story');
  const [selectedFriendId, setSelectedFriendId] = useState<string | null>(null);
  const [visitedIds, setVisitedIds] = useState<Set<string>>(new Set());
  const [activityDone, setActivityDone] = useState(false);

  const selectedFriend = RELIGIONS.find((r) => r.id === selectedFriendId);

  if (step === 'story') {
    return (
      <div className="space-y-6 animate-pop">
        <NarrationBox
          text="Di Indonesia ada berbagai agama dan kepercayaan. Teman-temanku memiliki agama yang berbeda-beda, dan kami semua berteman baik. Ketuk setiap teman untuk berkenalan!"
          audioEnabled={audioEnabled}
        />

        {/* Grid 6 Teman Berpakaian Sehari-hari (Setara) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {RELIGIONS.map((rel) => {
            const isSelected = selectedFriendId === rel.id;
            const isVisited = visitedIds.has(rel.id);

            return (
              <button
                key={rel.id}
                type="button"
                onClick={() => {
                  playClickSfx(audioEnabled);
                  setSelectedFriendId(rel.id);
                  setVisitedIds((prev) => new Set(prev).add(rel.id));
                  speakNarration(rel.greetingNarration, audioEnabled);
                }}
                className={`rounded-3xl p-4 bg-white border-3 flex flex-col items-center gap-2 transition active:scale-95 cursor-pointer relative ${
                  isSelected
                    ? 'border-teal-500 bg-teal-50/60 shadow-md scale-[1.02]'
                    : 'border-slate-200 hover:border-teal-300 shadow-xs'
                }`}
              >
                {isVisited && (
                  <span className="absolute top-3 right-3 text-emerald-500" aria-label="Sudah dikunjungi">
                    <CheckCircle2 className="w-6 h-6" />
                  </span>
                )}
                <FriendAvatarSvg
                  name={rel.childName}
                  shirtColor={rel.childShirtColor}
                  hairColor={rel.childHairColor}
                  skinTone={rel.childSkinTone}
                  className="w-24 h-24 sm:w-28 sm:h-28"
                />
                <div className="font-display text-xl font-bold text-slate-900">{rel.childName}</div>
                <span className="text-sm font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                  {rel.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Balon Sapaan Teman yang Dipilih */}
        {selectedFriend ? (
          <div className="animate-pop bg-teal-50 border-2 border-teal-300 rounded-3xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-lg sm:text-xl font-bold text-teal-950 text-center sm:text-left">
              “{selectedFriend.greetingText}”
            </p>
            <button
              type="button"
              onClick={() => speakNarration(selectedFriend.greetingNarration, audioEnabled)}
              className="min-h-12 px-4 py-2 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              <span>Ulangi Suara</span>
            </button>
          </div>
        ) : (
          <p className="text-center text-slate-600 font-semibold">
            👆 Ketuk gambar teman di atas untuk mendengar perkenalan mereka!
          </p>
        )}

        {/* Tombol Lanjut ke Layar 5 (Aktivitas) */}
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

  // Layar 5: Pos 1 - Aktivitas Mencocokkan 6 Agama -> 5 Rumah Ibadah (Gereja berkapasitas 2)
  const sources = RELIGIONS.map((r) => ({
    id: r.id,
    label: r.name,
    sublabel: `Agama ${r.childName}`,
    targetId: r.worshipPlaceId,
  }));

  const targets = WORSHIP_PLACES.map((p) => ({
    id: p.id,
    title: p.name,
    subtitle: p.id === 'gereja' ? 'Untuk 2 agama' : undefined,
    visual: <WorshipPlaceSvg placeId={p.id} className="w-32 h-24" />,
    capacity: p.id === 'gereja' ? 2 : 1,
  }));

  return (
    <div className="space-y-6 animate-pop">
      <NarrationBox
        text="Ayo cocokkan nama agama di sebelah kiri dengan gambar tempat ibadahnya! Kamu bisa mengetuk kartu lalu mengetuk tempat ibadah, atau menyeretnya."
        audioEnabled={audioEnabled}
      />

      <MatchActivity
        instruction="Cocokkan ke-6 agama ke tempat ibadahnya. (Catatan: Gereja memiliki 2 tempat untuk Kristen Protestan dan Katolik)"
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
            <span>Pesan & Refleksi Pos 1</span>
          </div>
          <p className="font-display text-2xl font-bold text-slate-900">
            “Indonesia memiliki banyak agama, dan kita bersaudara sebagai sesama anak bangsa.”
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                speakNarration(
                  'Indonesia memiliki banyak agama, dan kita bersaudara sebagai sesama anak bangsa.',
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
