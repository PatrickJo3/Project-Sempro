export const TEACHER_GUIDE = {
  title: 'Panduan Singkat bagi Guru',
  subtitle: 'Pendidikan Pancasila Kelas III SD (Fase B) — Materi Keberagaman Agama di Indonesia',
  duration: '30 – 40 menit (1 sampai 2 pertemuan)',
  objectives: [
    'Siswa mampu menyebutkan agama-agama yang ada di Indonesia secara netral dan menghargai.',
    'Siswa mampu mengenali tempat ibadah dan hari besar keagamaan di Indonesia.',
    'Siswa mampu menunjukkan contoh sikap saling menghormati teman yang berbeda agama di sekolah dan lingkungan.',
  ],
  usageModes: [
    {
      title: 'Mode Klasikal (1 Perangkat + Proyektor)',
      steps: [
        'Guru membuka Jelajah Harmoni di laptop yang tersambung ke proyektor dan pengeras suara.',
        'Guru membimbing siswa menjelajahi satu pos pada setiap sesi, lalu meminta siswa bergantian maju memilih jawaban.',
        'Setelah setiap pos selesai, guru memandu diskusi singkat dengan pertanyaan pemantik.',
      ],
    },
    {
      title: 'Mode Berpasangan / Mandiri (Tablet, Chromebook, atau HP)',
      steps: [
        'Setiap pasangan siswa menjelajahi pos secara bergantian agar melatih kerja sama dan diskusi sopan.',
        'Ingatkan siswa untuk menekan tombol suara (🔊) bila membutuhkan bantuan membaca teks.',
        'Jika perangkat digunakan bergantian dengan kelompok lain, gunakan tombol "Mulai Ulang" di Peta.',
      ],
    },
  ],
  discussionPrompts: [
    {
      pos: 'Pos 1 — Agama-agama di Indonesia',
      prompt: '“Apa hal menarik yang baru kalian ketahui tentang keberagaman agama di Indonesia?”',
    },
    {
      pos: 'Pos 2 — Rumah Ibadah',
      prompt: '“Bagaimana cara kita menjaga ketenangan dan kebersihan jika melewati rumah ibadah di sekitar kita?”',
    },
    {
      pos: 'Pos 3 — Hari Besar Keagamaan',
      prompt: '“Apa yang bisa kita ucapkan atau lakukan ketika teman atau tetangga merayakan hari besarnya?”',
    },
    {
      pos: 'Pos 4 — Saling Menghormati',
      prompt: '“Coba ceritakan satu contoh sikap saling menghormati yang bisa kalian lakukan di kelas hari ini!”',
    },
  ],
  neutralityReminder:
    'Mohon menjaga suasana diskusi tetap hangat, netral, dan inklusif. Hindari meminta siswa membandingkan ajaran agama atau mewajibkan siswa menyebutkan agamanya bila ia merasa kurang nyaman.',
  troubleshooting: [
    'Audio tidak terdengar: Pastikan volume perangkat aktif, tombol 🔊 di sudut kanan atas menyala, dan klik layar sekali agar browser mengizinkan pemutaran suara.',
    'Jaringan tidak stabil: Halaman ini ringan dan dirancang tetap berjalan setelah dimuat pertama kali. Alternatifnya, gunakan mode klasikal dari satu perangkat guru.',
    'Privasi & Keselamatan Anak: Media ini tidak memuat iklan, tidak meminta login/data pribadi, dan menyimpan progres bintang hanya di perangkat lokal.',
  ],
};
