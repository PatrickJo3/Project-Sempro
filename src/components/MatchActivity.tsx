import React, { useState } from 'react';
import { Check, Hand } from 'lucide-react';
import { FeedbackBanner } from './FeedbackBanner';
import { playClickSfx, playRetrySfx, playSuccessSfx, speakNarration } from '../utils/audio';

export interface MatchSourceItem {
  id: string;
  label: string;
  sublabel?: string;
  targetId: string;
}

export interface MatchTargetItem {
  id: string;
  title: string;
  subtitle?: string;
  visual: React.ReactNode;
  capacity?: number; // default 1, Gereja = 2 di Pos 1
}

interface MatchActivityProps {
  instruction: string;
  sources: MatchSourceItem[];
  targets: MatchTargetItem[];
  audioEnabled: boolean;
  onComplete: () => void;
}

export const MatchActivity: React.FC<MatchActivityProps> = ({
  instruction,
  sources,
  targets,
  audioEnabled,
  onComplete,
}) => {
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);
  const [matchedMap, setMatchedMap] = useState<Record<string, string[]>>({});
  const [feedback, setFeedback] = useState<{ type: 'success' | 'retry'; message: string } | null>(null);

  const matchedSourceIds = new Set(Object.values(matchedMap).flat());
  const allMatched = matchedSourceIds.size === sources.length;

  const attemptMatch = (sourceId: string, targetId: string) => {
    const source = sources.find((s) => s.id === sourceId);
    if (!source || matchedSourceIds.has(sourceId)) return;

    if (source.targetId === targetId) {
      const current = matchedMap[targetId] ?? [];
      const nextMap = { ...matchedMap, [targetId]: [...current, sourceId] };
      setMatchedMap(nextMap);
      setSelectedSourceId(null);

      const newCount = Object.values(nextMap).flat().length;
      playSuccessSfx(audioEnabled);

      if (newCount === sources.length) {
        const msg = 'Hebat sekali! Semua pasangan sudah cocok dengan tepat!';
        setFeedback({ type: 'success', message: msg });
        speakNarration(msg, audioEnabled);
        onComplete();
      } else {
        setFeedback({ type: 'success', message: `Bagus! "${source.label}" sudah cocok!` });
      }
    } else {
      playRetrySfx(audioEnabled);
      setFeedback({
        type: 'retry',
        message: `Ayo coba lagi! "${source.label}" belum cocok di sini.`,
      });
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl px-4 py-3 flex items-center gap-3 text-sky-900 font-semibold text-base sm:text-lg">
        <Hand className="w-6 h-6 shrink-0 text-sky-600" />
        <span>{instruction}</span>
      </div>

      {feedback && <FeedbackBanner type={feedback.type} message={feedback.message} />}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kiri: Kartu Sumber */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-display text-lg font-bold text-slate-700 px-1">
            1. Pilih atau seret kartu ini:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {sources.map((item) => {
              const isMatched = matchedSourceIds.has(item.id);
              const isSelected = selectedSourceId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  draggable={!isMatched}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', item.id);
                    setSelectedSourceId(item.id);
                  }}
                  onClick={() => {
                    if (isMatched) return;
                    playClickSfx(audioEnabled);
                    setSelectedSourceId(isSelected ? null : item.id);
                  }}
                  className={`w-full min-h-16 px-4 py-3 rounded-2xl border-2 text-left transition flex items-center justify-between gap-3 ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-70 cursor-default'
                      : isSelected
                        ? 'bg-amber-100 border-amber-500 text-slate-900 shadow-md scale-[1.02] cursor-pointer'
                        : 'bg-white border-slate-300 hover:border-blue-400 hover:bg-blue-50/50 text-slate-800 shadow-xs cursor-grab active:cursor-grabbing'
                  }`}
                >
                  <div>
                    <div className="font-display font-bold text-lg">{item.label}</div>
                    {item.sublabel && <div className="text-sm text-slate-600">{item.sublabel}</div>}
                  </div>
                  {isMatched ? (
                    <span className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </span>
                  ) : isSelected ? (
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-400 text-slate-900 shrink-0">
                      Dipilih
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kanan: Zona Tujuan */}
        <div className="lg:col-span-7 space-y-3">
          <h3 className="font-display text-lg font-bold text-slate-700 px-1">
            2. Letakkan di pasangan yang tepat:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {targets.map((target) => {
              const capacity = target.capacity ?? 1;
              const placedIds = matchedMap[target.id] ?? [];
              const isFull = placedIds.length >= capacity;

              return (
                <button
                  key={target.id}
                  type="button"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const draggedId = e.dataTransfer.getData('text/plain') || selectedSourceId;
                    if (draggedId && !isFull) {
                      attemptMatch(draggedId, target.id);
                    }
                  }}
                  onClick={() => {
                    if (selectedSourceId && !isFull) {
                      attemptMatch(selectedSourceId, target.id);
                    }
                  }}
                  className={`rounded-3xl border-2 p-4 text-left transition flex flex-col items-center gap-2.5 ${
                    isFull
                      ? 'bg-emerald-50 border-emerald-400 shadow-xs cursor-default'
                      : selectedSourceId
                        ? 'bg-white border-dashed border-blue-500 hover:bg-blue-50 shadow-sm cursor-pointer'
                        : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs cursor-pointer'
                  }`}
                >
                  <div className="flex justify-center">{target.visual}</div>
                  <div className="text-center">
                    <div className="font-display font-bold text-lg text-slate-900">{target.title}</div>
                    {target.subtitle && <div className="text-sm text-slate-600">{target.subtitle}</div>}
                  </div>

                  {/* Slot Jawaban */}
                  <div className="w-full space-y-1.5 mt-1">
                    {Array.from({ length: capacity }).map((_, slotIdx) => {
                      const placedSourceId = placedIds[slotIdx];
                      const placedItem = sources.find((s) => s.id === placedSourceId);

                      return (
                        <div
                          key={slotIdx}
                          className={`w-full min-h-10 rounded-xl px-3 py-1.5 text-sm font-bold flex items-center justify-center gap-1.5 border ${
                            placedItem
                              ? 'bg-emerald-500 border-emerald-600 text-white'
                              : 'bg-slate-50 border-dashed border-slate-300 text-slate-400'
                          }`}
                        >
                          {placedItem ? (
                            <>
                              <Check className="w-4 h-4 shrink-0" />
                              <span className="truncate">{placedItem.label}</span>
                            </>
                          ) : (
                            <span>{capacity > 1 ? `Pasangan ${slotIdx + 1}` : 'Letakkan di sini'}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {allMatched && (
        <div className="text-center pt-2 text-emerald-800 font-display font-bold text-xl animate-pop">
          ⭐ Semua pasangan berhasil dicocokkan!
        </div>
      )}
    </div>
  );
};
