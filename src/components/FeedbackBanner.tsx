import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';

interface FeedbackBannerProps {
  type: 'success' | 'retry';
  message: string;
}

export const FeedbackBanner: React.FC<FeedbackBannerProps> = ({ type, message }) => {
  if (type === 'success') {
    return (
      <div
        role="status"
        className="animate-pop rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-900 px-5 py-4 flex items-center gap-3 font-bold text-lg"
      >
        <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
        <span>{message}</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="animate-shake rounded-2xl bg-amber-100 border-2 border-amber-400 text-amber-900 px-5 py-4 flex items-center gap-3 font-bold text-lg"
    >
      <Sparkles className="w-7 h-7 text-amber-600 shrink-0" />
      <span>{message}</span>
    </div>
  );
};
