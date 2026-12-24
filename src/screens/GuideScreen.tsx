import React from 'react';
import { Compass, Hand, Map, Volume2 } from 'lucide-react';
import { NarrationBox } from '../components/NarrationBox';
import { playClickSfx } from '../utils/audio';

interface GuideScreenProps {
  audioEnabled: boolean;
  onReady: () => void;
}

export const GuideScreen: React.FC<GuideScreenProps> = ({ audioEnabled, onReady }) => {
  const steps = [
    {
      icon: <Hand className="w-12 h-12 text-orange-600" />,
      bg: 'bg-orange-50 border-orange-200',
      title: '1. Ketuk atau Seret',
      desc: 'Ketuk gambar untuk mendengar cerita, atau seret kartu ke pasangan yang tepat.',
    },
    {
      icon: <Volume2 className="w-12 h-12 text-blue-600" />,
      bg: 'bg-blue-50 border-blue-200',
      title: '2. Dengarkan Suara',
      desc: 'Tekan tombol Dengar Suara kapan saja agar Nara membacakan teks untukmu.',
    },
    {
      icon: <Map className="w-12 h-12 text-teal-600" />,
      bg: 'bg-teal-50 border-teal-200',
      title: '3. Kembali ke Peta',
      desc: 'Gunakan tombol Kembali atau Beranda di atas layar jika ingin berpindah pos.',
    },
  ];

  return (
    <div className="space-y-6 animate-pop">
      <NarrationBox
        text="Sebelum berangkat menjelajah, yuk kenali tiga cara mudah bermain di Jelajah Harmoni!"
        narration="Sebelum berangkat menjelajah, yuk kenali tiga cara mudah bermain di Jelajah Harmoni. Pertama, ketuk atau seret gambar. Kedua, dengarkan suara kapan saja. Ketiga, kembali ke peta untuk memilih pos lain."
        audioEnabled={audioEnabled}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {steps.map((step) => (
          <div
            key={step.title}
            className={`rounded-3xl border-2 p-6 text-center flex flex-col items-center gap-4 shadow-xs ${step.bg}`}
          >
            <div className="w-22 h-22 rounded-full bg-white shadow-xs flex items-center justify-center">
              {step.icon}
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900">{step.title}</h2>
            <p className="text-slate-700 font-medium text-lg leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-5 text-center">
        <p className="text-lg font-bold text-amber-900">
          🎯 Tujuan Penjelajahan: Kunjungi ke-5 pos, kumpulkan 5 bintang, dan raih Lencana "Penjelajah Harmoni"!
        </p>
      </div>

      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={() => {
            playClickSfx(audioEnabled);
            onReady();
          }}
          className="min-h-16 px-10 py-4 rounded-3xl bg-teal-600 hover:bg-teal-700 active:scale-95 text-white font-display font-bold text-2xl shadow-lg flex items-center gap-3 transition cursor-pointer border-b-4 border-teal-800"
        >
          <Compass className="w-7 h-7" />
          <span>Siap! Menuju Peta</span>
        </button>
      </div>
    </div>
  );
};
