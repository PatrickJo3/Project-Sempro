// Audio utility: memutar file narasi .wav natural di /public/assets/audio/
// dengan fallback otomatis ke Web Speech API jika file belum tersedia,
// ditambah efek suara lembut Web Audio API.

const FOLDERS = {
  intro: 'Beranda, Petunjuk, & Peta',
  pos1: 'Pos 1 Agama-agama di Indonesia',
  pos2: 'Pos 2 Rumah Ibadah',
  pos3: 'Pos 3 Hari Besar',
  pos4: 'Pos 4 Saling Menghormati',
  pos5: 'Pos 5 Kuis Harmoni',
  reward: 'Aktivitas, Refleksi & Penghargaan',
} as const;

// Pemetaan naskah -> file audio di public/assets/audio/
// File 01-44 sudah tersedia; 45-63 otomatis langsung aktif begitu file dimasukkan.
const AUDIO_BY_TEXT: Record<string, string> = {
  // 1. Beranda, Petunjuk, & Peta
  'Halo, teman-teman! Selamat datang di Jelajah Harmoni. Aku Nara, pemandumu hari ini. Ayo kita menjelajahi keberagaman agama di Indonesia bersama-sama!':
    `${FOLDERS.intro}/01_beranda_sapaan.wav`,
  'Sebelum berangkat menjelajah, yuk kenali tiga cara mudah bermain di Jelajah Harmoni. Pertama, ketuk atau seret gambar. Kedua, dengarkan suara kapan saja. Ketiga, kembali ke peta untuk memilih pos lain.':
    `${FOLDERS.intro}/02_petunjuk.wav`,
  'Pilih satu pos di peta untuk kamu kunjungi. Kamu bebas memilih urutan pos yang kamu suka!':
    `${FOLDERS.intro}/03_peta_belum.wav`,
  'Wah, hebat sekali! Kamu sudah menyelesaikan semua pos! Yuk ketuk tombol Ambil Lencana di bawah!':
    `${FOLDERS.intro}/04_peta_selesai.wav`,

  // 2. Pos 1 — Agama-agama di Indonesia
  'Di Indonesia ada berbagai agama dan kepercayaan. Teman-temanku memiliki agama yang berbeda-beda, dan kami semua berteman baik. Ketuk setiap teman untuk berkenalan!':
    `${FOLDERS.pos1}/05_pos1_pengantar.wav`,
  'Halo, aku Alya. Aku beragama Islam. Tempat ibadahku adalah Masjid.':
    `${FOLDERS.pos1}/06_pos1_alya.wav`,
  'Halo, aku Beni. Aku beragama Kristen Protestan. Tempat ibadahku adalah Gereja.':
    `${FOLDERS.pos1}/07_pos1_beni.wav`,
  'Halo, aku Clara. Aku beragama Katolik. Tempat ibadahku adalah Gereja.':
    `${FOLDERS.pos1}/08_pos1_clara.wav`,
  'Halo, aku Made. Aku beragama Hindu. Tempat ibadahku adalah Pura.':
    `${FOLDERS.pos1}/09_pos1_made.wav`,
  'Halo, aku Sari. Aku beragama Buddha. Tempat ibadahku adalah Vihara.':
    `${FOLDERS.pos1}/10_pos1_sari.wav`,
  'Halo, aku Lina. Aku beragama Khonghucu. Tempat ibadahku adalah Klenteng atau Litang.':
    `${FOLDERS.pos1}/11_pos1_lina.wav`,
  'Ayo cocokkan nama agama di sebelah kiri dengan gambar tempat ibadahnya! Kamu bisa mengetuk kartu lalu mengetuk tempat ibadah, atau menyeretnya.':
    `${FOLDERS.pos1}/12_pos1_aktivitas.wav`,

  // 3. Pos 2 — Rumah Ibadah
  'Sekarang kita berjalan-jalan melihat lima rumah ibadah di Indonesia! Ketuk setiap rumah ibadah untuk mendengar nama dan kegiatan di dalamnya.':
    `${FOLDERS.pos2}/13_pos2_pengantar.wav`,
  'Ini adalah Masjid, tempat ibadah umat Islam. Di masjid, umat Islam salat berjamaah dan berdoa dengan tenang.':
    `${FOLDERS.pos2}/14_pos2_masjid.wav`,
  'Ini adalah Gereja, tempat ibadah umat Kristen Protestan dan Katolik. Di gereja, umat berdoa dan menyanyikan lagu pujian bersama.':
    `${FOLDERS.pos2}/15_pos2_gereja.wav`,
  'Ini adalah Pura, tempat ibadah umat Hindu. Di pura, umat Hindu bersembahyang dengan tenang sambil membawa persembahan bunga.':
    `${FOLDERS.pos2}/16_pos2_pura.wav`,
  'Ini adalah Vihara, tempat ibadah umat Buddha. Di vihara, umat Buddha berdoa dan bermeditasi dengan damai.':
    `${FOLDERS.pos2}/17_pos2_vihara.wav`,
  'Ini adalah Klenteng atau Litang, tempat ibadah umat Khonghucu. Di sini umat bersembahyang dan berdoa dengan penuh hormat.':
    `${FOLDERS.pos2}/18_pos2_klenteng.wav`,
  'Ayo pasangkan kegiatan ibadah di sebelah kiri ke rumah ibadah yang sesuai!':
    `${FOLDERS.pos2}/19_pos2_aktivitas.wav`,

  // 4. Pos 3 — Hari Besar Keagamaan
  'Setiap agama memiliki hari besar yang dirayakan dengan penuh kebahagiaan bersama keluarga. Ketuk setiap kartu untuk mendengar cerita hari raya teman-teman!':
    `${FOLDERS.pos3}/20_pos3_pengantar.wav`,
  'Hari besar umat Islam antara lain Idulfitri dan Iduladha. Saat Idulfitri, keluarga saling bermaafan dan berbagi kebahagiaan.':
    `${FOLDERS.pos3}/21_pos3_idulfitri.wav`,
  'Hari besar umat Kristen Protestan antara lain Natal dan Paskah. Keluarga berkumpul dengan penuh sukacita dan damai.':
    `${FOLDERS.pos3}/22_pos3_natal_protestan.wav`,
  'Hari besar umat Katolik juga antara lain Natal dan Paskah. Umat mengikuti misa dan merayakannya bersama keluarga.':
    `${FOLDERS.pos3}/23_pos3_natal_katolik.wav`,
  'Hari besar umat Hindu antara lain Nyepi dan Galungan. Saat Nyepi, suasana dijaga tetap hening dan damai.':
    `${FOLDERS.pos3}/24_pos3_nyepi.wav`,
  'Hari besar umat Buddha adalah Waisak. Umat berdoa di vihara dan menyalakan pelita kedamaian.':
    `${FOLDERS.pos3}/25_pos3_waisak.wav`,
  'Hari besar umat Khonghucu antara lain Tahun Baru Imlek. Keluarga berkumpul dengan hiasan lampion merah yang ceria.':
    `${FOLDERS.pos3}/26_pos3_imlek.wav`,
  'Ayo cocokkan nama hari besar keagamaan dengan gambar suasana perayaannya!':
    `${FOLDERS.pos3}/27_pos3_aktivitas.wav`,

  // 5. Pos 4 — Saling Menghormati
  'Yuk simak cerita tentang dua teman berbeda agama yang saling menghormati di sekolah!':
    `${FOLDERS.pos4}/28_pos4_pengantar.wav`,
  'Suatu sore, Alya dan Beni sedang mengerjakan tugas sekolah bersama. Saat waktu beribadah tiba, Alya meminta izin sebentar untuk beribadah. Beni tersenyum dan menunggu dengan tenang sambil merapikan buku agar Alya bisa beribadah dengan nyaman.':
    `${FOLDERS.pos4}/29_pos4_cerita.wav`,
  'Saat sedang belajar kelompok di rumah, temanmu izin sebentar untuk beribadah. Sikap yang baik adalah?':
    `${FOLDERS.pos4}/30_pos4_s1_soal.wav`,
  'Hebat! Menunggu dengan tenang membuat temanmu nyaman saat beribadah.':
    `${FOLDERS.pos4}/31_pos4_s1_benar.wav`,
  'Hmm, suara keras bisa mengganggu teman yang sedang beribadah. Yuk, pilih cara yang lebih ramah!':
    `${FOLDERS.pos4}/32_pos4_s1_coba1.wav`,
  'Kalau diajak mengobrol, teman jadi kurang fokus berdoa. Ayo coba pilihan lain!':
    `${FOLDERS.pos4}/33_pos4_s1_coba2.wav`,
  'Tetanggamu yang berbeda agama sedang merayakan hari besar keagamaannya. Sikap yang baik adalah?':
    `${FOLDERS.pos4}/34_pos4_s2_soal.wav`,
  'Mengejek bisa membuat hati teman sedih. Yuk, pilih sikap yang menghargai!':
    `${FOLDERS.pos4}/35_pos4_s2_coba1.wav`,
  'Bagus sekali! Mengucapkan selamat membuat hubungan bertetangga semakin rukun.':
    `${FOLDERS.pos4}/36_pos4_s2_benar.wav`,
  'Menjaga kebersihan adalah tanda saling menghormati. Ayo coba pilihan lainnya!':
    `${FOLDERS.pos4}/37_pos4_s2_coba2.wav`,
  'Di sekolah, ada teman berbeda agama yang terjatuh dan buku-bukunya berserakan. Apa yang sebaiknya kamu lakukan?':
    `${FOLDERS.pos4}/38_pos4_s3_soal.wav`,
  'Sebagai sesama teman, kita perlu saling menolong tanpa membedakan agama. Yuk coba lagi!':
    `${FOLDERS.pos4}/39_pos4_s3_coba1.wav`,
  'Menertawakan teman yang jatuh tentu tidak baik. Ayo pilih tindakan yang peduli!':
    `${FOLDERS.pos4}/40_pos4_s3_coba2.wav`,
  'Keren! Saling menolong tanpa memandang agama adalah wujud hidup rukun.':
    `${FOLDERS.pos4}/41_pos4_s3_benar.wav`,

  // 6. Pos 5 — Kuis Harmoni
  'Soal satu. Tempat ibadah umat Islam disebut?':
    `${FOLDERS.pos5}/42_q1_soal.wav`,
  'Benar sekali! Tempat ibadah umat Islam disebut Masjid.':
    `${FOLDERS.pos5}/43_q1_benar.wav`,
  'Belum tepat, yuk ingat lagi rumah ibadah umat Islam di Pos 2!':
    `${FOLDERS.pos5}/44_q1_coba.wav`,
  'Soal dua. Hari raya Nyepi dirayakan oleh umat?':
    `${FOLDERS.pos5}/45_q2_soal.wav`,
  'Hebat! Hari raya Nyepi dirayakan oleh umat Hindu.':
    `${FOLDERS.pos5}/46_q2_benar.wav`,
  'Ayo coba lagi! Hari raya Nyepi adalah hari besar umat yang beribadah di Pura.':
    `${FOLDERS.pos5}/47_q2_coba.wav`,
  'Soal tiga. Umat Kristen Protestan dan Katolik beribadah di?':
    `${FOLDERS.pos5}/48_q3_soal.wav`,
  'Tepat! Umat Kristen Protestan dan Katolik beribadah di Gereja.':
    `${FOLDERS.pos5}/49_q3_benar.wav`,
  'Hampir benar! Yuk coba pilih tempat ibadah yang tepat.':
    `${FOLDERS.pos5}/50_q3_coba.wav`,
  'Soal empat. Hari besar Waisak dirayakan oleh umat?':
    `${FOLDERS.pos5}/51_q4_soal.wav`,
  'Bagus! Waisak adalah hari besar umat Buddha.':
    `${FOLDERS.pos5}/52_q4_benar.wav`,
  'Yuk coba lagi! Umat yang merayakan Waisak beribadah di Vihara.':
    `${FOLDERS.pos5}/53_q4_coba.wav`,
  'Soal lima. Klenteng atau Litang adalah tempat ibadah umat?':
    `${FOLDERS.pos5}/54_q5_soa.wav`,
  'Pintar! Klenteng atau Litang adalah tempat ibadah umat Khonghucu.':
    `${FOLDERS.pos5}/55_q5_benar.wav`,
  'Belum tepat, ayo ingat kembali tempat ibadah umat Khonghucu!':
    `${FOLDERS.pos5}/56_q5_coba.wav`,
  'Soal enam. Ketika temanmu sedang beribadah, sikap yang baik adalah?':
    `${FOLDERS.pos5}/57_q6_soal.wav`,
  'Luar biasa! Menunggu dengan tenang menunjukkan sikap saling menghormati.':
    `${FOLDERS.pos5}/58_q6_benar.wav`,
  'Yuk pilih sikap yang membuat teman merasa nyaman dan dihormati!':
    `${FOLDERS.pos5}/59_q6_coba.wav`,
  'Hebat! Kamu telah menyelesaikan Kuis Harmoni dan mendapatkan bintang Pos 5!':
    `${FOLDERS.pos5}/60_kuis_selesai.wav`,

  // 7. Aktivitas, Refleksi, & Penghargaan
  'Hebat sekali! Semua pasangan sudah cocok dengan tepat!':
    `${FOLDERS.reward}/61_match_selesai.wav`,
  'Selamat, Penjelajah Harmoni! Kamu telah mengunjungi semua pos dan mengenal keberagaman agama di Indonesia. Mari kita selalu hidup rukun dan saling menghormati!':
    `${FOLDERS.reward}/62_reward_lengkap.wav`,
  'Indonesia memiliki banyak agama, dan kita bersaudara sebagai sesama anak bangsa.':
    `${FOLDERS.reward}/64_pos1_refleksi.wav`,
  'Mari kita selalu menjaga ketenangan dan kebersihan di dekat setiap rumah ibadah.':
    `${FOLDERS.reward}/65_pos2_refleksi.wav`,
  'Mengucapkan selamat dan ikut berbahagia saat hari raya teman membuat persahabatan makin hangat!':
    `${FOLDERS.reward}/66_pos3_refleksi.wav`,
  'Tidak mengganggu teman beribadah dan tetap bekerja sama adalah tanda anak Indonesia yang saling menghormati!':
    `${FOLDERS.reward}/67_pos4_refleksi.wav`,
};

function resolveAudioPath(text: string): string | null {
  const exact = AUDIO_BY_TEXT[text];
  if (exact) return exact;
  if (text.startsWith('Kamu sudah mengumpulkan ')) {
    return `${FOLDERS.reward}/63_reward_belum.wav`;
  }
  return null;
}

function toAudioUrl(relPath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return normalizedBase + 'assets/audio/' + encodeURI(relPath);
}

let audioCtx: AudioContext | null = null;
let currentAudio: HTMLAudioElement | null = null;
let speakTimer: number | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function stopNarration(): void {
  if (speakTimer !== null) {
    window.clearTimeout(speakTimer);
    speakTimer = null;
  }
  if (currentAudio) {
    currentAudio.onplay = null;
    currentAudio.onended = null;
    currentAudio.onerror = null;
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function speakWithTtsFallback(
  text: string,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }

  speakTimer = window.setTimeout(() => {
    speakTimer = null;
    try {
      window.speechSynthesis.resume();
    } catch {
      // Abaikan jika browser tidak mendukung resume
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.92;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
  }, 60);
}

export function speakNarration(
  text: string,
  enabled: boolean,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (!enabled || typeof window === 'undefined') {
    onEnd?.();
    return;
  }

  stopNarration();

  const relPath = resolveAudioPath(text);
  if (relPath) {
    const audio = new Audio(toAudioUrl(relPath));
    currentAudio = audio;
    let fellBack = false;

    const fallback = () => {
      if (fellBack || currentAudio !== audio) return;
      fellBack = true;
      currentAudio = null;
      speakWithTtsFallback(text, onStart, onEnd);
    };

    audio.onplay = () => {
      if (currentAudio === audio) onStart?.();
    };
    audio.onended = () => {
      if (currentAudio === audio) {
        currentAudio = null;
        onEnd?.();
      }
    };
    audio.onerror = fallback;

    audio.play().catch(fallback);
    return;
  }

  speakWithTtsFallback(text, onStart, onEnd);
}

function playTone(
  freq: number,
  duration: number,
  startTimeOffset = 0,
  gainPeak = 0.12,
  type: OscillatorType = 'sine'
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startTimeOffset);

  gain.gain.setValueAtTime(0.001, ctx.currentTime + startTimeOffset);
  gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + startTimeOffset + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTimeOffset + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime + startTimeOffset);
  osc.stop(ctx.currentTime + startTimeOffset + duration + 0.02);
}

export function playClickSfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(520, 0.07, 0, 0.08, 'triangle');
}

export function playSuccessSfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 0.12, 'sine');
  playTone(659.25, 0.18, 0.1, 0.12, 'sine');
  playTone(783.99, 0.25, 0.2, 0.14, 'sine');
}

export function playRetrySfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(392.0, 0.15, 0, 0.09, 'sine');
  playTone(349.23, 0.18, 0.12, 0.08, 'sine');
}

export function playFanfareSfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 0.12, 'triangle');
  playTone(659.25, 0.14, 0.12, 0.12, 'triangle');
  playTone(783.99, 0.16, 0.24, 0.13, 'triangle');
  playTone(1046.5, 0.4, 0.36, 0.15, 'triangle');
}
