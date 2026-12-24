import React from 'react';
import type { WorshipPlaceId } from '../data/religions';

/** Karakter Pemandu Netral ("Nara") — anak Indonesia berpakaian kasual sehari-hari + tas penjelajah */
export const GuideCharacterSvg: React.FC<{ className?: string }> = ({ className = 'w-32 h-32' }) => (
  <svg viewBox="0 0 160 160" className={className} role="img" aria-label="Karakter pemandu Nara">
    {/* Latar lingkaran lembut */}
    <circle cx="80" cy="80" r="74" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="4" />
    {/* Tali tas penjelajah */}
    <rect x="44" y="102" width="72" height="44" rx="22" fill="#0D9488" />
    <path d="M56 105 L66 144" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
    <path d="M104 105 L94 144" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
    {/* Lengan melambai */}
    <path d="M112 114 Q134 94 132 76" stroke="#F1C6A7" strokeWidth="13" strokeLinecap="round" fill="none" />
    <circle cx="132" cy="74" r="7" fill="#F1C6A7" />
    {/* Leher */}
    <rect x="70" y="88" width="20" height="18" rx="8" fill="#E8B896" />
    {/* Kepala */}
    <circle cx="80" cy="64" r="32" fill="#F1C6A7" />
    {/* Rambut kasual netral */}
    <path
      d="M48 62 C48 36, 112 36, 112 62 C104 50, 92 48, 80 48 C68 48, 56 50, 48 62 Z"
      fill="#292524"
    />
    {/* Telinga */}
    <circle cx="48" cy="66" r="6" fill="#E8B896" />
    <circle cx="112" cy="66" r="6" fill="#E8B896" />
    {/* Mata ceria */}
    <circle cx="69" cy="64" r="4" fill="#1E293B" />
    <circle cx="91" cy="64" r="4" fill="#1E293B" />
    <circle cx="70.5" cy="62.5" r="1.4" fill="#FFFFFF" />
    <circle cx="92.5" cy="62.5" r="1.4" fill="#FFFFFF" />
    {/* Pipi merona */}
    <ellipse cx="60" cy="72" rx="5" ry="3" fill="#FDA4AF" opacity="0.7" />
    <ellipse cx="100" cy="72" rx="5" ry="3" fill="#FDA4AF" opacity="0.7" />
    {/* Senyum ramah */}
    <path d="M70 76 Q80 86 90 76" stroke="#9A3412" strokeWidth="3.2" strokeLinecap="round" fill="none" />
    {/* Pin kompas kecil di baju */}
    <circle cx="80" cy="122" r="9" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
    <polygon points="80,115 83,122 80,129 77,122" fill="#EA580C" />
  </svg>
);

/** Avatar Anak Sebaya (Pos 1) — berpakaian sehari-hari yang seragam & ramah */
export const FriendAvatarSvg: React.FC<{
  name: string;
  shirtColor: string;
  hairColor: string;
  skinTone: string;
  className?: string;
}> = ({ name, shirtColor, hairColor, skinTone, className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 120 120" className={className} role="img" aria-label={`Ilustrasi teman bernama ${name}`}>
    <circle cx="60" cy="60" r="56" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" />
    {/* Badan kaos sehari-hari */}
    <path d="M26 108 C26 84, 94 84, 94 108 Z" fill={shirtColor} />
    <circle cx="60" cy="86" r="9" fill="#FFFFFF" opacity="0.25" />
    {/* Leher & Kepala */}
    <rect x="53" y="70" width="14" height="14" rx="6" fill={skinTone} />
    <circle cx="60" cy="52" r="24" fill={skinTone} />
    {/* Rambut */}
    <path
      d="M36 50 C36 28, 84 28, 84 50 C78 40, 68 38, 60 38 C52 38, 42 40, 36 50 Z"
      fill={hairColor}
    />
    {/* Mata & Senyum */}
    <circle cx="51" cy="52" r="3" fill="#1E293B" />
    <circle cx="69" cy="52" r="3" fill="#1E293B" />
    <ellipse cx="45" cy="58" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.6" />
    <ellipse cx="75" cy="58" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.6" />
    <path d="M52 62 Q60 69 68 62" stroke="#7C2D12" strokeWidth="2.6" strokeLinecap="round" fill="none" />
  </svg>
);

/** Ilustrasi 5 Rumah Ibadah dengan gaya, ukuran, dan tingkat kerincian yang seimbang */
export const WorshipPlaceSvg: React.FC<{ placeId: WorshipPlaceId; className?: string }> = ({
  placeId,
  className = 'w-36 h-28',
}) => {
  switch (placeId) {
    case 'masjid':
      return (
        <svg viewBox="0 0 180 140" className={className} role="img" aria-label="Ilustrasi Masjid">
          <rect x="0" y="0" width="180" height="140" rx="18" fill="#E0F2FE" />
          <rect x="0" y="112" width="180" height="28" rx="8" fill="#86EFAC" />
          {/* Menara kiri & kanan */}
          <rect x="24" y="48" width="18" height="68" rx="3" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M24 48 Q33 30 42 48 Z" fill="#0D9488" />
          <rect x="138" y="48" width="18" height="68" rx="3" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M138 48 Q147 30 156 48 Z" fill="#0D9488" />
          {/* Kubah utama */}
          <path d="M52 66 C52 24, 128 24, 128 66 Z" fill="#0D9488" stroke="#0F766E" strokeWidth="2.5" />
          <line x1="90" y1="22" x2="90" y2="34" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="90" cy="20" r="4.5" fill="#F59E0B" />
          {/* Badan masjid */}
          <rect x="44" y="66" width="92" height="50" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          {/* Pintu & jendela lengkung */}
          <path d="M78 116 V90 Q90 78 102 90 V116 Z" fill="#0F766E" />
          <path d="M54 102 V88 Q61 82 68 88 V102 Z" fill="#99F6E4" />
          <path d="M112 102 V88 Q119 82 126 88 V102 Z" fill="#99F6E4" />
        </svg>
      );

    case 'gereja':
      return (
        <svg viewBox="0 0 180 140" className={className} role="img" aria-label="Ilustrasi Gereja">
          <rect x="0" y="0" width="180" height="140" rx="18" fill="#E0F2FE" />
          <rect x="0" y="112" width="180" height="28" rx="8" fill="#86EFAC" />
          {/* Sayap kiri & kanan */}
          <rect x="30" y="74" width="120" height="42" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.5" />
          <polygon points="24,74 90,46 156,74" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.5" />
          {/* Menara tengah */}
          <rect x="68" y="38" width="44" height="78" rx="3" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="2.5" />
          <polygon points="62,38 90,18 118,38" fill="#2563EB" stroke="#1D4ED8" strokeWidth="2.5" />
          {/* Simbol salib di puncak */}
          <line x1="90" y1="7" x2="90" y2="20" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="84" y1="12" x2="96" y2="12" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
          {/* Jendela kaca bundar & pintu */}
          <circle cx="90" cy="58" r="10" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
          <path d="M78 116 V92 Q90 82 102 92 V116 Z" fill="#1E40AF" />
          <rect x="40" y="88" width="14" height="18" rx="7" fill="#93C5FD" />
          <rect x="126" y="88" width="14" height="18" rx="7" fill="#93C5FD" />
        </svg>
      );

    case 'pura':
      return (
        <svg viewBox="0 0 180 140" className={className} role="img" aria-label="Ilustrasi Pura">
          <rect x="0" y="0" width="180" height="140" rx="18" fill="#E0F2FE" />
          <rect x="0" y="112" width="180" height="28" rx="8" fill="#86EFAC" />
          {/* Candi Bentar (Gapura terbelah) kiri & kanan */}
          <polygon points="28,116 28,60 48,38 56,38 56,116" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          <polygon points="152,116 152,60 132,38 124,38 124,116" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          {/* Garis ukiran bertingkat */}
          <line x1="30" y1="76" x2="55" y2="76" stroke="#FED7AA" strokeWidth="2.5" />
          <line x1="30" y1="92" x2="55" y2="92" stroke="#FED7AA" strokeWidth="2.5" />
          <line x1="125" y1="76" x2="150" y2="76" stroke="#FED7AA" strokeWidth="2.5" />
          <line x1="125" y1="92" x2="150" y2="92" stroke="#FED7AA" strokeWidth="2.5" />
          {/* Meru bertingkat di belakang */}
          <rect x="74" y="72" width="32" height="44" fill="#FFF7ED" stroke="#9A3412" strokeWidth="2.2" />
          <polygon points="62,72 90,54 118,72" fill="#475569" />
          <polygon points="68,58 90,42 112,58" fill="#334155" />
          <polygon points="75,44 90,26 105,44" fill="#1E293B" />
          <circle cx="90" cy="23" r="3.5" fill="#F59E0B" />
          {/* Tangga masuk */}
          <rect x="72" y="106" width="36" height="10" rx="2" fill="#FDBA74" />
        </svg>
      );

    case 'vihara':
      return (
        <svg viewBox="0 0 180 140" className={className} role="img" aria-label="Ilustrasi Vihara">
          <rect x="0" y="0" width="180" height="140" rx="18" fill="#E0F2FE" />
          <rect x="0" y="112" width="180" height="28" rx="8" fill="#86EFAC" />
          {/* Bangunan utama Vihara */}
          <rect x="42" y="70" width="96" height="46" rx="4" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.5" />
          {/* Atap bertingkat khas Vihara */}
          <path d="M26 72 Q90 54 154 72 L144 58 Q90 44 36 58 Z" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
          <path d="M46 54 Q90 36 134 54 L124 40 Q90 28 56 40 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
          {/* Stupa kecil di puncak */}
          <path d="M80 34 Q90 12 100 34 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
          <circle cx="90" cy="16" r="3.5" fill="#F59E0B" />
          {/* Pintu & jendela */}
          <rect x="78" y="84" width="24" height="32" rx="4" fill="#B45309" />
          <circle cx="58" cy="92" r="8" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <circle cx="122" cy="92" r="8" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
        </svg>
      );

    case 'klenteng':
      return (
        <svg viewBox="0 0 180 140" className={className} role="img" aria-label="Ilustrasi Klenteng atau Litang">
          <rect x="0" y="0" width="180" height="140" rx="18" fill="#E0F2FE" />
          <rect x="0" y="112" width="180" height="28" rx="8" fill="#86EFAC" />
          {/* Badan bangunan */}
          <rect x="42" y="68" width="96" height="48" rx="4" fill="#FFF1F2" stroke="#BE123C" strokeWidth="2.5" />
          {/* Pilar merah */}
          <rect x="52" y="70" width="8" height="46" fill="#E11D48" />
          <rect x="120" y="70" width="8" height="46" fill="#E11D48" />
          {/* Atap lengkung melentik */}
          <path
            d="M24 68 Q90 56 156 68 Q144 50 132 48 L48 48 Q36 50 24 68 Z"
            fill="#E11D48"
            stroke="#9F1239"
            strokeWidth="2.5"
          />
          <path
            d="M44 48 Q90 36 136 48 Q124 32 114 30 L66 30 Q56 32 44 48 Z"
            fill="#F43F5E"
            stroke="#9F1239"
            strokeWidth="2.5"
          />
          {/* Lampion gantung */}
          <circle cx="38" cy="78" r="7" fill="#EF4444" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="142" cy="78" r="7" fill="#EF4444" stroke="#F59E0B" strokeWidth="2" />
          {/* Pintu bundar / lengkung */}
          <rect x="78" y="84" width="24" height="32" rx="4" fill="#9F1239" />
          <circle cx="90" cy="60" r="5" fill="#FBBF24" />
        </svg>
      );
  }
};

/** Ilustrasi Suasana Hari Besar (Pos 3) */
export const HolidaySceneSvg: React.FC<{ holidayId: string; className?: string }> = ({
  holidayId,
  className = 'w-28 h-24',
}) => {
  switch (holidayId) {
    case 'idulfitri':
      return (
        <svg viewBox="0 0 140 110" className={className} role="img" aria-label="Ilustrasi Ketupat Idulfitri">
          <rect width="140" height="110" rx="16" fill="#CCFBF1" />
          {/* Ketupat */}
          <polygon points="70,18 102,54 70,90 38,54" fill="#14B8A6" stroke="#0F766E" strokeWidth="3" />
          <line x1="54" y1="36" x2="86" y2="72" stroke="#99F6E4" strokeWidth="3" />
          <line x1="86" y1="36" x2="54" y2="72" stroke="#99F6E4" strokeWidth="3" />
          {/* Bintang kecil */}
          <circle cx="28" cy="28" r="5" fill="#F59E0B" />
          <circle cx="112" cy="30" r="4" fill="#F59E0B" />
        </svg>
      );
    case 'natal-protestan':
      return (
        <svg viewBox="0 0 140 110" className={className} role="img" aria-label="Ilustrasi Pohon Natal">
          <rect width="140" height="110" rx="16" fill="#DBEAFE" />
          <rect x="64" y="82" width="12" height="16" rx="2" fill="#92400E" />
          <polygon points="70,22 40,62 100,62" fill="#16A34A" />
          <polygon points="70,40 34,84 106,84" fill="#15803D" />
          <circle cx="70" cy="20" r="6" fill="#F59E0B" />
          <circle cx="58" cy="54" r="4" fill="#EF4444" />
          <circle cx="82" cy="68" r="4" fill="#FBBF24" />
          <circle cx="54" cy="74" r="4" fill="#60A5FA" />
        </svg>
      );
    case 'natal-katolik':
      return (
        <svg viewBox="0 0 140 110" className={className} role="img" aria-label="Ilustrasi Lilin Damai Paskah">
          <rect width="140" height="110" rx="16" fill="#EDE9FE" />
          <rect x="58" y="42" width="24" height="50" rx="6" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3" />
          <path d="M70 16 Q78 30 70 38 Q62 30 70 16 Z" fill="#F59E0B" />
          <ellipse cx="38" cy="78" rx="12" ry="15" fill="#A78BFA" />
          <ellipse cx="102" cy="78" rx="12" ry="15" fill="#F472B6" />
        </svg>
      );
    case 'nyepi':
      return (
        <svg viewBox="0 0 140 110" className={className} role="img" aria-label="Ilustrasi Suasana Hening Nyepi">
          <rect width="140" height="110" rx="16" fill="#FFEDD5" />
          {/* Bulan sabit & bintang suasana hening */}
          <circle cx="70" cy="52" r="24" fill="#FB923C" />
          <circle cx="78" cy="46" r="20" fill="#FFEDD5" />
          <circle cx="34" cy="32" r="4" fill="#EA580C" />
          <circle cx="108" cy="36" r="5" fill="#EA580C" />
          <path d="M22 92 Q70 76 118 92" stroke="#C2410C" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'waisak':
      return (
        <svg viewBox="0 0 140 110" className={className} role="img" aria-label="Ilustrasi Teratai dan Pelita Waisak">
          <rect width="140" height="110" rx="16" fill="#FEF3C7" />
          {/* Kelopak bunga teratai */}
          <ellipse cx="70" cy="70" rx="14" ry="26" fill="#F472B6" />
          <ellipse cx="50" cy="74" rx="12" ry="22" transform="rotate(-28 50 74)" fill="#F9A8D4" />
          <ellipse cx="90" cy="74" rx="12" ry="22" transform="rotate(28 90 74)" fill="#F9A8D4" />
          {/* Cahaya pelita */}
          <path d="M70 20 Q78 34 70 44 Q62 34 70 20 Z" fill="#F59E0B" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 140 110" className={className} role="img" aria-label="Ilustrasi Lampion Imlek">
          <rect width="140" height="110" rx="16" fill="#FFE4E6" />
          <line x1="70" y1="10" x2="70" y2="26" stroke="#9F1239" strokeWidth="3" />
          <ellipse cx="70" cy="54" rx="28" ry="26" fill="#E11D48" stroke="#9F1239" strokeWidth="3" />
          <ellipse cx="70" cy="54" rx="14" ry="26" fill="none" stroke="#FBBF24" strokeWidth="2.5" />
          <rect x="56" y="24" width="28" height="8" rx="3" fill="#F59E0B" />
          <rect x="56" y="78" width="28" height="8" rx="3" fill="#F59E0B" />
          <line x1="70" y1="86" x2="70" y2="100" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
};

/** Ilustrasi Cerita Saling Menghormati (Pos 4) */
export const RespectStorySvg: React.FC<{ className?: string }> = ({ className = 'w-full max-w-md h-44' }) => (
  <svg viewBox="0 0 360 160" className={className} role="img" aria-label="Dua teman berbeda agama saling menghormati">
    <rect width="360" height="160" rx="20" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="3" />
    {/* Meja belajar */}
    <rect x="115" y="108" width="130" height="12" rx="6" fill="#D97706" />
    <rect x="130" y="120" width="10" height="28" fill="#B45309" />
    <rect x="220" y="120" width="10" height="28" fill="#B45309" />
    {/* Buku di meja */}
    <rect x="150" y="96" width="38" height="12" rx="3" fill="#3B82F6" />
    <rect x="194" y="98" width="30" height="10" rx="3" fill="#10B981" />
    {/* Teman 1 (bersiap beribadah) */}
    <circle cx="88" cy="64" r="22" fill="#E8B896" />
    <path d="M66 62 C66 40, 110 40, 110 62 Z" fill="#1E293B" />
    <circle cx="81" cy="64" r="3" fill="#1E293B" />
    <circle cx="95" cy="64" r="3" fill="#1E293B" />
    <path d="M81 73 Q88 79 95 73" stroke="#7C2D12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M58 136 C58 96, 118 96, 118 136 Z" fill="#0D9488" />
    {/* Teman 2 (menunggu dengan tenang & tersenyum) */}
    <circle cx="272" cy="64" r="22" fill="#F1C6A7" />
    <path d="M250 62 C250 40, 294 40, 294 62 Z" fill="#3B2314" />
    <circle cx="265" cy="64" r="3" fill="#1E293B" />
    <circle cx="279" cy="64" r="3" fill="#1E293B" />
    <path d="M265 73 Q272 79 279 73" stroke="#7C2D12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M242 136 C242 96, 302 96, 302 136 Z" fill="#2563EB" />
    {/* Hati harmoni di tengah atas */}
    <path
      d="M180 54 C180 44, 164 40, 164 52 C164 62, 180 72, 180 72 C180 72, 196 62, 196 52 C196 40, 180 44, 180 54 Z"
      fill="#F43F5E"
    />
  </svg>
);

/** Lencana Penjelajah Harmoni (Layar 14) */
export const HarmoniBadgeSvg: React.FC<{ className?: string }> = ({ className = 'w-44 h-44' }) => (
  <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Lencana Penjelajah Harmoni">
    {/* Pita medali */}
    <polygon points="62,132 46,190 78,176 92,190 96,138" fill="#0D9488" />
    <polygon points="138,132 154,190 122,176 108,190 104,138" fill="#2563EB" />
    {/* Lingkaran luar emas */}
    <circle cx="100" cy="88" r="68" fill="#F59E0B" stroke="#B45309" strokeWidth="5" />
    <circle cx="100" cy="88" r="56" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 4" />
    {/* Bintang besar di tengah */}
    <polygon
      points="100,44 113,70 142,74 121,94 126,122 100,109 74,122 79,94 58,74 87,70"
      fill="#F59E0B"
      stroke="#B45309"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Kilau kecil */}
    <circle cx="34" cy="40" r="5" fill="#FBBF24" />
    <circle cx="168" cy="44" r="6" fill="#34D399" />
    <circle cx="166" cy="120" r="4" fill="#60A5FA" />
  </svg>
);
