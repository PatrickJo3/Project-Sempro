export type WorshipPlaceId = 'masjid' | 'gereja' | 'pura' | 'vihara' | 'klenteng';

export interface ReligionInfo {
  id: string;
  name: string;
  worshipPlaceId: WorshipPlaceId;
  worshipPlaceName: string;
  holidays: string;
  childName: string;
  childShirtColor: string;
  childHairColor: string;
  childSkinTone: string;
  greetingText: string;
  greetingNarration: string;
}

export interface WorshipPlaceInfo {
  id: WorshipPlaceId;
  name: string;
  subtitle: string;
  religionsLabel: string;
  shortDescription: string;
  narration: string;
  activityLabel: string;
  activityDetail: string;
  accentBg: string;
  accentBorder: string;
}

export interface HolidayCardInfo {
  id: string;
  religionName: string;
  holidayName: string;
  shortStory: string;
  narration: string;
  matchLabel: string;
  sceneTitle: string;
  sceneSubtitle: string;
  accentBg: string;
}

export const RELIGIONS: ReligionInfo[] = [
  {
    id: 'islam',
    name: 'Islam',
    worshipPlaceId: 'masjid',
    worshipPlaceName: 'Masjid',
    holidays: 'Idulfitri dan Iduladha',
    childName: 'Alya',
    childShirtColor: '#0D9488',
    childHairColor: '#1E293B',
    childSkinTone: '#E8B896',
    greetingText: 'Halo, aku Alya! Aku beragama Islam. Tempat ibadahku adalah Masjid.',
    greetingNarration: 'Halo, aku Alya. Aku beragama Islam. Tempat ibadahku adalah Masjid.',
  },
  {
    id: 'kristen-protestan',
    name: 'Kristen Protestan',
    worshipPlaceId: 'gereja',
    worshipPlaceName: 'Gereja',
    holidays: 'Natal dan Paskah',
    childName: 'Beni',
    childShirtColor: '#2563EB',
    childHairColor: '#292524',
    childSkinTone: '#D49A74',
    greetingText: 'Halo, aku Beni! Aku beragama Kristen Protestan. Tempat ibadahku adalah Gereja.',
    greetingNarration: 'Halo, aku Beni. Aku beragama Kristen Protestan. Tempat ibadahku adalah Gereja.',
  },
  {
    id: 'katolik',
    name: 'Katolik',
    worshipPlaceId: 'gereja',
    worshipPlaceName: 'Gereja',
    holidays: 'Natal dan Paskah',
    childName: 'Clara',
    childShirtColor: '#7C3AED',
    childHairColor: '#3B2314',
    childSkinTone: '#F1C6A7',
    greetingText: 'Halo, aku Clara! Aku beragama Katolik. Tempat ibadahku adalah Gereja.',
    greetingNarration: 'Halo, aku Clara. Aku beragama Katolik. Tempat ibadahku adalah Gereja.',
  },
  {
    id: 'hindu',
    name: 'Hindu',
    worshipPlaceId: 'pura',
    worshipPlaceName: 'Pura',
    holidays: 'Nyepi dan Galungan',
    childName: 'Made',
    childShirtColor: '#EA580C',
    childHairColor: '#1C1917',
    childSkinTone: '#DDA680',
    greetingText: 'Halo, aku Made! Aku beragama Hindu. Tempat ibadahku adalah Pura.',
    greetingNarration: 'Halo, aku Made. Aku beragama Hindu. Tempat ibadahku adalah Pura.',
  },
  {
    id: 'buddha',
    name: 'Buddha',
    worshipPlaceId: 'vihara',
    worshipPlaceName: 'Vihara',
    holidays: 'Waisak',
    childName: 'Sari',
    childShirtColor: '#D97706',
    childHairColor: '#1E293B',
    childSkinTone: '#F3CCA8',
    greetingText: 'Halo, aku Sari! Aku beragama Buddha. Tempat ibadahku adalah Vihara.',
    greetingNarration: 'Halo, aku Sari. Aku beragama Buddha. Tempat ibadahku adalah Vihara.',
  },
  {
    id: 'khonghucu',
    name: 'Khonghucu',
    worshipPlaceId: 'klenteng',
    worshipPlaceName: 'Klenteng (Litang)',
    holidays: 'Tahun Baru Imlek',
    childName: 'Lina',
    childShirtColor: '#E11D48',
    childHairColor: '#18181B',
    childSkinTone: '#F5D0B5',
    greetingText: 'Halo, aku Lina! Aku beragama Khonghucu. Tempat ibadahku adalah Klenteng atau Litang.',
    greetingNarration: 'Halo, aku Lina. Aku beragama Khonghucu. Tempat ibadahku adalah Klenteng atau Litang.',
  },
];

export const WORSHIP_PLACES: WorshipPlaceInfo[] = [
  {
    id: 'masjid',
    name: 'Masjid',
    subtitle: 'Tempat ibadah umat Islam',
    religionsLabel: 'Islam',
    shortDescription: 'Di masjid, umat Islam melaksanakan salat berjamaah, berdoa, dan membaca kitab suci bersama.',
    narration: 'Ini adalah Masjid, tempat ibadah umat Islam. Di masjid, umat Islam salat berjamaah dan berdoa dengan tenang.',
    activityLabel: 'Salat berjamaah & mengaji',
    activityDetail: 'Beribadah dan berdoa bersama dengan tertib',
    accentBg: 'bg-teal-50',
    accentBorder: 'border-teal-300',
  },
  {
    id: 'gereja',
    name: 'Gereja',
    subtitle: 'Tempat ibadah umat Kristen Protestan & Katolik',
    religionsLabel: 'Kristen Protestan & Katolik',
    shortDescription: 'Di gereja, umat Kristen Protestan dan Katolik beribadah bersama, bernyanyi lagu pujian, dan berdoa.',
    narration: 'Ini adalah Gereja, tempat ibadah umat Kristen Protestan dan Katolik. Di gereja, umat berdoa dan menyanyikan lagu pujian bersama.',
    activityLabel: 'Kebaktian & misa bersama',
    activityDetail: 'Berdoa dan menyanyikan lagu pujian',
    accentBg: 'bg-blue-50',
    accentBorder: 'border-blue-300',
  },
  {
    id: 'pura',
    name: 'Pura',
    subtitle: 'Tempat ibadah umat Hindu',
    religionsLabel: 'Hindu',
    shortDescription: 'Di pura, umat Hindu melaksanakan persembahyangan, membawa canang bunga, dan berdoa bersama.',
    narration: 'Ini adalah Pura, tempat ibadah umat Hindu. Di pura, umat Hindu bersembahyang dengan tenang sambil membawa persembahan bunga.',
    activityLabel: 'Sembahyang membawa canang',
    activityDetail: 'Berdoa dengan khidmat di halaman pura',
    accentBg: 'bg-orange-50',
    accentBorder: 'border-orange-300',
  },
  {
    id: 'vihara',
    name: 'Vihara',
    subtitle: 'Tempat ibadah umat Buddha',
    religionsLabel: 'Buddha',
    shortDescription: 'Di vihara, umat Buddha berdoa, bermeditasi dengan tenang, dan belajar berbuat kebaikan.',
    narration: 'Ini adalah Vihara, tempat ibadah umat Buddha. Di vihara, umat Buddha berdoa dan bermeditasi dengan damai.',
    activityLabel: 'Berdoa & meditasi tenang',
    activityDetail: 'Melatih ketenangan hati dan kebaikan',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-300',
  },
  {
    id: 'klenteng',
    name: 'Klenteng (Litang)',
    subtitle: 'Tempat ibadah umat Khonghucu',
    religionsLabel: 'Khonghucu',
    shortDescription: 'Di klenteng atau litang, umat Khonghucu bersembahyang menggunakan dupa dan berdoa untuk kebaikan bersama.',
    narration: 'Ini adalah Klenteng atau Litang, tempat ibadah umat Khonghucu. Di sini umat bersembahyang dan berdoa dengan penuh hormat.',
    activityLabel: 'Sembahyang dengan dupa',
    activityDetail: 'Berdoa penuh hormat di ruang ibadah',
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-300',
  },
];

export const HOLIDAY_CARDS: HolidayCardInfo[] = [
  {
    id: 'idulfitri',
    religionName: 'Islam',
    holidayName: 'Idulfitri & Iduladha',
    shortStory: 'Saat Idulfitri, keluarga Alya saling memaafkan, berkumpul, dan berbagi makanan hangat bersama tetangga.',
    narration: 'Hari besar umat Islam antara lain Idulfitri dan Iduladha. Saat Idulfitri, keluarga saling bermaafan dan berbagi kebahagiaan.',
    matchLabel: 'Idulfitri',
    sceneTitle: 'Ketupat & Silaturahmi',
    sceneSubtitle: 'Saling bermaafan bersama keluarga',
    accentBg: 'bg-teal-50',
  },
  {
    id: 'natal-protestan',
    religionName: 'Kristen Protestan',
    holidayName: 'Natal & Paskah',
    shortStory: 'Saat Natal, Beni dan keluarganya menghias pohon Natal, beribadah di gereja, dan berbagi kasih.',
    narration: 'Hari besar umat Kristen Protestan antara lain Natal dan Paskah. Keluarga berkumpul dengan penuh sukacita dan damai.',
    matchLabel: 'Natal',
    sceneTitle: 'Pohon Natal & Lilin Damai',
    sceneSubtitle: 'Berbagi kasih dan sukacita',
    accentBg: 'bg-blue-50',
  },
  {
    id: 'natal-katolik',
    religionName: 'Katolik',
    holidayName: 'Natal & Paskah',
    shortStory: 'Saat Natal dan Paskah, Clara mengikuti misa bersama keluarga dan mengucapkan salam damai kepada sesama.',
    narration: 'Hari besar umat Katolik juga antara lain Natal dan Paskah. Umat mengikuti misa dan merayakannya bersama keluarga.',
    matchLabel: 'Paskah',
    sceneTitle: 'Lilin & Telur Paskah',
    sceneSubtitle: 'Merayakan harapan bersama keluarga',
    accentBg: 'bg-violet-50',
  },
  {
    id: 'nyepi',
    religionName: 'Hindu',
    holidayName: 'Nyepi & Galungan',
    shortStory: 'Saat Nyepi, Made dan keluarga menjaga keheningan untuk merenung. Saat Galungan, mereka memasang penjor.',
    narration: 'Hari besar umat Hindu antara lain Nyepi dan Galungan. Saat Nyepi, suasana dijaga tetap hening dan damai.',
    matchLabel: 'Nyepi',
    sceneTitle: 'Suasana Hening & Penjor',
    sceneSubtitle: 'Merenung dengan tenang dan damai',
    accentBg: 'bg-orange-50',
  },
  {
    id: 'waisak',
    religionName: 'Buddha',
    holidayName: 'Waisak',
    shortStory: 'Saat Waisak, Sari berdoa di vihara dan menyalakan pelita sebagai simbol kedamaian bagi semua makhluk.',
    narration: 'Hari besar umat Buddha adalah Waisak. Umat berdoa di vihara dan menyalakan pelita kedamaian.',
    matchLabel: 'Waisak',
    sceneTitle: 'Pelita & Bunga Teratai',
    sceneSubtitle: 'Berdoa untuk kedamaian bersama',
    accentBg: 'bg-amber-50',
  },
  {
    id: 'imlek',
    religionName: 'Khonghucu',
    holidayName: 'Tahun Baru Imlek',
    shortStory: 'Saat Tahun Baru Imlek, rumah Lina dihiasi lampion merah, berkumpul makan bersama, dan berbagi angpau.',
    narration: 'Hari besar umat Khonghucu antara lain Tahun Baru Imlek. Keluarga berkumpul dengan hiasan lampion merah yang ceria.',
    matchLabel: 'Tahun Baru Imlek',
    sceneTitle: 'Lampion Merah & Kumpul Keluarga',
    sceneSubtitle: 'Berbagi doa baik di tahun baru',
    accentBg: 'bg-rose-50',
  },
];
