import React, { useState } from 'react';
import { ArrowRight, Award, RotateCcw, Star, Volume2 } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { RespectStorySvg, WorshipPlaceSvg } from '../components/Illustrations';
import { FeedbackBanner } from '../components/FeedbackBanner';
import { playClickSfx, playFanfareSfx, playRetrySfx, playSuccessSfx, speakNarration } from '../utils/audio';

interface Pos5QuizScreenProps {
  audioEnabled: boolean;
  onCompleteQuiz: (correctCount: number) => void;
  onOpenReward: () => void;
}

export const Pos5QuizScreen: React.FC<Pos5QuizScreenProps> = ({
  audioEnabled,
  onCompleteQuiz,
  onOpenReward,
}) => {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState(0);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'retry'; message: string } | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentQ = QUIZ_QUESTIONS[questionIdx];

  const handleSelectOption = (optionId: 'A' | 'B' | 'C') => {
    if (answeredCorrectly) return;

    if (optionId === currentQ.correctOptionId) {
      playSuccessSfx(audioEnabled);
      setAnsweredCorrectly(true);
      setFeedback({ type: 'success', message: currentQ.correctFeedback });
      speakNarration(currentQ.correctFeedback, audioEnabled);

      if (!hadWrongAttempt) {
        setFirstTryCorrectCount((c) => c + 1);
      }
    } else {
      playRetrySfx(audioEnabled);
      setHadWrongAttempt(true);
      setFeedback({ type: 'retry', message: currentQ.retryFeedback });
      speakNarration(currentQ.retryFeedback, audioEnabled);
    }
  };

  const handleNext = () => {
    playClickSfx(audioEnabled);
    if (questionIdx < QUIZ_QUESTIONS.length - 1) {
      setQuestionIdx((i) => i + 1);
      setAnsweredCorrectly(false);
      setHadWrongAttempt(false);
      setFeedback(null);
    } else {
      setShowResult(true);
      onCompleteQuiz(firstTryCorrectCount);
      playFanfareSfx(audioEnabled);
      speakNarration(
        'Hebat! Kamu telah menyelesaikan Kuis Harmoni dan mendapatkan bintang Pos 5!',
        audioEnabled
      );
    }
  };

  const handleRestart = () => {
    playClickSfx(audioEnabled);
    setQuestionIdx(0);
    setFirstTryCorrectCount(0);
    setHadWrongAttempt(false);
    setAnsweredCorrectly(false);
    setFeedback(null);
    setShowResult(false);
  };

  // Layar 13: Hasil Kuis (Ramah, personal, tanpa perbandingan skor antarsiswa)
  if (showResult) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-[2.2rem] border-4 border-violet-200 shadow-lg p-8 text-center space-y-6 animate-pop">
        <div className="flex justify-center gap-2">
          {Array.from({ length: QUIZ_QUESTIONS.length }).map((_, idx) => (
            <Star
              key={idx}
              className="w-10 h-10 fill-amber-400 text-amber-500 animate-pop"
            />
          ))}
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-bold text-violet-900">
          Kuis Harmoni Selesai! 🎉
        </h2>

        <p className="text-xl font-semibold text-slate-700 leading-relaxed">
          Hebat sekali! Kamu berhasil menuntaskan semua {QUIZ_QUESTIONS.length} soal dengan semangat
          ({firstTryCorrectCount} soal benar langsung pada percobaan pertama).
        </p>

        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 text-amber-950 font-bold text-lg">
          ⭐ Bintang Pos 5 berhasil kamu raih!
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="w-full sm:w-auto min-h-14 px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Ulangi Kuis</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSfx(audioEnabled);
              onOpenReward();
            }}
            className="w-full sm:w-auto min-h-14 px-8 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-display font-bold text-xl flex items-center justify-center gap-2 cursor-pointer border-b-4 border-amber-600 shadow-md"
          >
            <Award className="w-6 h-6" />
            <span>Lihat Penghargaan</span>
          </button>
        </div>
      </div>
    );
  }

  // Layar 12: Kuis Harmoni (1 soal bergambar per layar, 3 pilihan, tanpa timer)
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-pop">
      {/* Progress bar kuis */}
      <div className="flex items-center justify-between gap-4 bg-violet-50 border-2 border-violet-200 rounded-2xl px-5 py-3">
        <span className="font-display font-bold text-violet-900 text-lg">
          Soal {questionIdx + 1} dari {QUIZ_QUESTIONS.length}
        </span>
        <button
          type="button"
          onClick={() => speakNarration(currentQ.narration, audioEnabled)}
          className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
        >
          <Volume2 className="w-5 h-5" />
          <span>Bacakan Soal</span>
        </button>
      </div>

      {/* Kartu Soal Bergambar */}
      <div className="bg-white rounded-[2rem] border-3 border-slate-200 p-6 sm:p-8 flex flex-col items-center gap-4 text-center shadow-xs">
        {currentQ.visualType === 'respect' || currentQ.visualType === 'diversity' ? (
          <RespectStorySvg className="w-full max-w-sm h-36" />
        ) : (
          <WorshipPlaceSvg placeId={currentQ.visualType} className="w-48 h-36" />
        )}
        <p className="text-sm font-semibold text-slate-500">{currentQ.visualCaption}</p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
          {currentQ.question}
        </h2>
      </div>

      {feedback && <FeedbackBanner type={feedback.type} message={feedback.message} />}

      {/* 3 Pilihan Jawaban Besar */}
      <div className="space-y-3">
        {currentQ.options.map((opt) => {
          const isCorrect = opt.id === currentQ.correctOptionId;
          return (
            <button
              key={opt.id}
              type="button"
              disabled={answeredCorrectly && !isCorrect}
              onClick={() => handleSelectOption(opt.id)}
              className={`w-full min-h-16 px-6 py-4 rounded-2xl border-3 font-display font-bold text-xl flex items-center gap-4 transition active:scale-[0.99] ${
                answeredCorrectly && isCorrect
                  ? 'bg-emerald-500 border-emerald-600 text-white shadow-md'
                  : answeredCorrectly
                    ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-default'
                    : 'bg-blue-600 hover:bg-blue-700 border-blue-800 text-white shadow-xs cursor-pointer'
              }`}
            >
              <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                {opt.id}
              </span>
              <span className="text-left">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {answeredCorrectly && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleNext}
            className="min-h-14 px-8 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-xl flex items-center gap-2 cursor-pointer border-b-4 border-orange-700"
          >
            <span>{questionIdx < QUIZ_QUESTIONS.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Kuis'}</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};
