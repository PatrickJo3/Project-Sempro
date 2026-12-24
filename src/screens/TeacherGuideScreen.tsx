import React from 'react';
import { BookOpen, Clock, MessageCircle, ShieldCheck, Wrench } from 'lucide-react';
import { TEACHER_GUIDE } from '../data/teacherGuide';

export const TeacherGuideScreen: React.FC = () => {
  return (
    <div className="space-y-6 animate-pop max-w-4xl mx-auto">
      {/* Header Panduan */}
      <div className="bg-teal-700 text-white rounded-3xl p-6 sm:p-8 shadow-md space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-sm font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Halaman Khusus Pendidik</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold">{TEACHER_GUIDE.title}</h2>
        <p className="text-teal-100 text-lg font-medium">{TEACHER_GUIDE.subtitle}</p>
        <div className="inline-flex items-center gap-2 pt-2 text-amber-200 font-bold text-base">
          <Clock className="w-5 h-5" />
          <span>Estimasi Waktu: {TEACHER_GUIDE.duration}</span>
        </div>
      </div>

      {/* Tujuan Pembelajaran */}
      <section className="bg-white rounded-3xl border-2 border-slate-200 p-6 space-y-3">
        <h3 className="font-display text-2xl font-bold text-teal-900">Tujuan Pembelajaran</h3>
        <ul className="list-disc pl-6 space-y-2 text-slate-800 font-medium text-lg">
          {TEACHER_GUIDE.objectives.map((obj) => (
            <li key={obj}>{obj}</li>
          ))}
        </ul>
      </section>

      {/* Cara Penggunaan di Kelas */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TEACHER_GUIDE.usageModes.map((mode) => (
          <div key={mode.title} className="bg-white rounded-3xl border-2 border-sky-200 p-6 space-y-3">
            <h3 className="font-display text-xl font-bold text-sky-900">{mode.title}</h3>
            <ol className="list-decimal pl-5 space-y-2 text-slate-700 text-base font-medium">
              {mode.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      {/* Pertanyaan Pemantik Diskusi */}
      <section className="bg-white rounded-3xl border-2 border-amber-200 p-6 space-y-4">
        <div className="flex items-center gap-2 text-amber-900">
          <MessageCircle className="w-6 h-6 text-amber-600" />
          <h3 className="font-display text-2xl font-bold">Contoh Pertanyaan Pemantik Diskusi</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TEACHER_GUIDE.discussionPrompts.map((item) => (
            <div key={item.pos} className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4 space-y-1">
              <div className="font-display font-bold text-amber-950">{item.pos}</div>
              <p className="text-slate-800 italic text-base">{item.prompt}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 flex items-start gap-3 text-emerald-950 text-base font-semibold">
          <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <span>{TEACHER_GUIDE.neutralityReminder}</span>
        </div>
      </section>

      {/* Kendala Teknis & Keamanan */}
      <section className="bg-white rounded-3xl border-2 border-slate-200 p-6 space-y-3">
        <div className="flex items-center gap-2 text-slate-900">
          <Wrench className="w-6 h-6 text-slate-600" />
          <h3 className="font-display text-2xl font-bold">Solusi Kendala Teknis Sederhana</h3>
        </div>
        <ul className="list-disc pl-6 space-y-2 text-slate-700 text-base font-medium">
          {TEACHER_GUIDE.troubleshooting.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};
