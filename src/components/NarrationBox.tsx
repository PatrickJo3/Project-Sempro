import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { GuideCharacterSvg } from './Illustrations';
import { speakNarration } from '../utils/audio';

interface NarrationBoxProps {
  text: string;
  narration?: string;
  audioEnabled: boolean;
  speakerName?: string;
}

export const NarrationBox: React.FC<NarrationBoxProps> = ({
  text,
  narration,
  audioEnabled,
  speakerName = 'Nara (Pemandu)',
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = () => {
    speakNarration(
      narration ?? text,
      audioEnabled,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-sky-200 shadow-sm p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
      <GuideCharacterSvg className="w-20 h-20 sm:w-24 sm:h-24 shrink-0" />
      <div className="flex-1 text-center sm:text-left">
        <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 mb-1.5">
          {speakerName}
        </span>
        <p className="text-lg sm:text-xl font-semibold text-slate-800 leading-relaxed">{text}</p>
      </div>
      <button
        type="button"
        onClick={handleSpeak}
        className={`min-h-14 px-5 py-3 rounded-2xl font-bold text-base sm:text-lg flex items-center gap-2 shrink-0 transition active:scale-95 cursor-pointer border-2 ${
          isSpeaking
            ? 'bg-amber-400 border-amber-500 text-slate-900'
            : 'bg-blue-600 hover:bg-blue-700 border-blue-700 text-white'
        }`}
      >
        <Volume2 className="w-6 h-6" />
        <span>{isSpeaking ? 'Membacakan...' : 'Dengar Suara'}</span>
      </button>
    </div>
  );
};
