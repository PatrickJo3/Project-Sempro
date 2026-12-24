export interface RespectScenario {
  id: string;
  situation: string;
  narration: string;
  options: {
    id: string;
    label: string;
    emoji: string;
    isRespectful: boolean;
    feedback: string;
  }[];
}

export const RESPECT_SCENARIOS: RespectScenario[] = [
  {
    id: 'sc-1',
    situation: 'Saat sedang belajar kelompok di rumah, temanmu izin sebentar untuk beribadah. Sikap yang baik adalah...',
    narration: 'Saat sedang belajar kelompok di rumah, temanmu izin sebentar untuk beribadah. Sikap yang baik adalah?',
    options: [
      {
        id: 'a',
        label: 'Menunggu dengan tenang sampai ia selesai beribadah',
        emoji: '🤫',
        isRespectful: true,
        feedback: 'Hebat! Menunggu dengan tenang membuat temanmu nyaman saat beribadah.',
      },
      {
        id: 'b',
        label: 'Memutar musik dengan suara sangat keras',
        emoji: '📢',
        isRespectful: false,
        feedback: 'Hmm, suara keras bisa mengganggu teman yang sedang beribadah. Yuk, pilih cara yang lebih ramah!',
      },
      {
        id: 'c',
        label: 'Mengajak teman itu mengobrol terus saat ia berdoa',
        emoji: '🗣️',
        isRespectful: false,
        feedback: 'Kalau diajak mengobrol, teman jadi kurang fokus berdoa. Ayo coba pilihan lain!',
      },
    ],
  },
  {
    id: 'sc-2',
    situation: 'Tetanggamu yang berbeda agama sedang merayakan hari besar keagamaannya. Sikap yang baik adalah...',
    narration: 'Tetanggamu yang berbeda agama sedang merayakan hari besar keagamaannya. Sikap yang baik adalah?',
    options: [
      {
        id: 'a',
        label: 'Mengejek pakaian atau hiasan hari rayanya',
        emoji: '🙅',
        isRespectful: false,
        feedback: 'Mengejek bisa membuat hati teman sedih. Yuk, pilih sikap yang menghargai!',
      },
      {
        id: 'b',
        label: 'Mengucapkan selamat hari raya dengan ramah',
        emoji: '🤝',
        isRespectful: true,
        feedback: 'Bagus sekali! Mengucapkan selamat membuat hubungan bertetangga semakin rukun.',
      },
      {
        id: 'c',
        label: 'Mengotori halaman rumah mereka saat acara berlangsung',
        emoji: '🗑️',
        isRespectful: false,
        feedback: 'Menjaga kebersihan adalah tanda saling menghormati. Ayo coba pilihan lainnya!',
      },
    ],
  },
  {
    id: 'sc-3',
    situation: 'Di sekolah, ada teman berbeda agama yang terjatuh dan buku-bukunya berserakan. Apa yang sebaiknya kamu lakukan?',
    narration: 'Di sekolah, ada teman berbeda agama yang terjatuh dan buku-bukunya berserakan. Apa yang sebaiknya kamu lakukan?',
    options: [
      {
        id: 'a',
        label: 'Membiarkannya saja karena berbeda agama',
        emoji: '🚶',
        isRespectful: false,
        feedback: 'Sebagai sesama teman, kita perlu saling menolong tanpa membedakan agama. Yuk coba lagi!',
      },
      {
        id: 'b',
        label: 'Menertawakannya bersama teman lain',
        emoji: '😆',
        isRespectful: false,
        feedback: 'Menertawakan teman yang jatuh tentu tidak baik. Ayo pilih tindakan yang peduli!',
      },
      {
        id: 'c',
        label: 'Segera membantunya berdiri dan merapikan bukunya',
        emoji: '💛',
        isRespectful: true,
        feedback: 'Keren! Saling menolong tanpa memandang agama adalah wujud hidup rukun.',
      },
    ],
  },
];

export const MAP_POSTS = [
  {
    id: 'pos1' as const,
    number: 1,
    title: 'Agama-agama di Indonesia',
    shortDesc: 'Kenalan dengan teman-teman baru',
    color: 'from-teal-400 to-teal-600',
    badgeBg: 'bg-teal-100 text-teal-800',
  },
  {
    id: 'pos2' as const,
    number: 2,
    title: 'Rumah Ibadah',
    shortDesc: 'Jelajah 5 tempat ibadah',
    color: 'from-blue-400 to-blue-600',
    badgeBg: 'bg-blue-100 text-blue-800',
  },
  {
    id: 'pos3' as const,
    number: 3,
    title: 'Hari Besar Keagamaan',
    shortDesc: 'Rayakan kebahagiaan bersama',
    color: 'from-amber-400 to-orange-500',
    badgeBg: 'bg-amber-100 text-amber-800',
  },
  {
    id: 'pos4' as const,
    number: 4,
    title: 'Saling Menghormati',
    shortDesc: 'Belajar sikap rukun di sekolah',
    color: 'from-emerald-400 to-emerald-600',
    badgeBg: 'bg-emerald-100 text-emerald-800',
  },
  {
    id: 'pos5' as const,
    number: 5,
    title: 'Kuis Harmoni',
    shortDesc: 'Tantangan seru & raih lencana!',
    color: 'from-violet-400 to-purple-600',
    badgeBg: 'bg-violet-100 text-violet-800',
  },
];
