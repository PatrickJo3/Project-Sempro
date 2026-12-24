import type { WorshipPlaceId } from './religions';

export interface QuizQuestion {
  id: string;
  question: string;
  narration: string;
  visualType: WorshipPlaceId | 'respect' | 'diversity';
  visualCaption: string;
  options: {
    id: 'A' | 'B' | 'C';
    label: string;
  }[];
  correctOptionId: 'A' | 'B' | 'C';
  correctFeedback: string;
  retryFeedback: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Tempat ibadah umat Islam disebut ...',
    narration: 'Soal satu. Tempat ibadah umat Islam disebut?',
    visualType: 'masjid',
    visualCaption: 'Tempat ibadah dengan kubah dan menara',
    options: [
      { id: 'A', label: 'Masjid' },
      { id: 'B', label: 'Pura' },
      { id: 'C', label: 'Vihara' },
    ],
    correctOptionId: 'A',
    correctFeedback: 'Benar sekali! Tempat ibadah umat Islam disebut Masjid.',
    retryFeedback: 'Belum tepat, yuk ingat lagi rumah ibadah umat Islam di Pos 2!',
  },
  {
    id: 'q2',
    question: 'Hari raya Nyepi dirayakan oleh umat ...',
    narration: 'Soal dua. Hari raya Nyepi dirayakan oleh umat?',
    visualType: 'pura',
    visualCaption: 'Hari raya dengan suasana hening dan damai',
    options: [
      { id: 'A', label: 'Buddha' },
      { id: 'B', label: 'Hindu' },
      { id: 'C', label: 'Katolik' },
    ],
    correctOptionId: 'B',
    correctFeedback: 'Hebat! Hari raya Nyepi dirayakan oleh umat Hindu.',
    retryFeedback: 'Ayo coba lagi! Hari raya Nyepi adalah hari besar umat yang beribadah di Pura.',
  },
  {
    id: 'q3',
    question: 'Umat Kristen Protestan dan Katolik beribadah di ...',
    narration: 'Soal tiga. Umat Kristen Protestan dan Katolik beribadah di?',
    visualType: 'gereja',
    visualCaption: 'Tempat berdoa dan menyanyikan lagu pujian',
    options: [
      { id: 'A', label: 'Klenteng' },
      { id: 'B', label: 'Vihara' },
      { id: 'C', label: 'Gereja' },
    ],
    correctOptionId: 'C',
    correctFeedback: 'Tepat! Umat Kristen Protestan dan Katolik beribadah di Gereja.',
    retryFeedback: 'Hampir benar! Yuk coba pilih tempat ibadah yang tepat.',
  },
  {
    id: 'q4',
    question: 'Hari besar Waisak dirayakan oleh umat ...',
    narration: 'Soal empat. Hari besar Waisak dirayakan oleh umat?',
    visualType: 'vihara',
    visualCaption: 'Perayaan dengan pelita dan bunga teratai',
    options: [
      { id: 'A', label: 'Buddha' },
      { id: 'B', label: 'Islam' },
      { id: 'C', label: 'Khonghucu' },
    ],
    correctOptionId: 'A',
    correctFeedback: 'Bagus! Waisak adalah hari besar umat Buddha.',
    retryFeedback: 'Yuk coba lagi! Umat yang merayakan Waisak beribadah di Vihara.',
  },
  {
    id: 'q5',
    question: 'Klenteng atau Litang adalah tempat ibadah umat ...',
    narration: 'Soal lima. Klenteng atau Litang adalah tempat ibadah umat?',
    visualType: 'klenteng',
    visualCaption: 'Bangunan beratap lengkung dengan lampion merah',
    options: [
      { id: 'A', label: 'Hindu' },
      { id: 'B', label: 'Khonghucu' },
      { id: 'C', label: 'Kristen Protestan' },
    ],
    correctOptionId: 'B',
    correctFeedback: 'Pintar! Klenteng atau Litang adalah tempat ibadah umat Khonghucu.',
    retryFeedback: 'Belum tepat, ayo ingat kembali tempat ibadah umat Khonghucu!',
  },
  {
    id: 'q6',
    question: 'Ketika temanmu sedang beribadah, sikap yang baik adalah ...',
    narration: 'Soal enam. Ketika temanmu sedang beribadah, sikap yang baik adalah?',
    visualType: 'respect',
    visualCaption: 'Hidup rukun bersama teman berbeda agama',
    options: [
      { id: 'A', label: 'Mengganggu teman' },
      { id: 'B', label: 'Menunggu dengan tenang' },
      { id: 'C', label: 'Mengejek teman' },
    ],
    correctOptionId: 'B',
    correctFeedback: 'Luar biasa! Menunggu dengan tenang menunjukkan sikap saling menghormati.',
    retryFeedback: 'Yuk pilih sikap yang membuat teman merasa nyaman dan dihormati!',
  },
];
