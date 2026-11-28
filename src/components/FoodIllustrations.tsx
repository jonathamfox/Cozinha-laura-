import React from 'react';
import type { IngredientId } from '../data/recipes';

interface IngredientGraphicProps {
  id: IngredientId;
  chopped?: boolean;
  className?: string;
}

export const IngredientGraphic: React.FC<IngredientGraphicProps> = ({
  id,
  chopped = false,
  className = 'w-20 h-20',
}) => {
  switch (id) {
    case 'morango':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <g transform="translate(-8, 4) rotate(-12 40 50)">
              <path
                d="M36 28 C22 28, 16 44, 24 64 C29 76, 38 82, 40 82 L40 28 Z"
                fill="#EF4444"
                stroke="#991B1B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M40 34 C33 38, 30 50, 36 68 L40 68 Z" fill="#FECACA" />
            </g>
            <g transform="translate(12, -2) rotate(14 60 50)">
              <path
                d="M60 28 C74 28, 80 44, 72 64 C67 76, 58 82, 56 82 L56 28 Z"
                fill="#EF4444"
                stroke="#991B1B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M56 34 C63 38, 66 50, 60 68 L56 68 Z" fill="#FECACA" />
            </g>
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M50 26 C24 26, 18 46, 28 69 C36 83, 45 89, 50 89 C55 89, 64 83, 72 69 C82 46, 76 26, 50 26 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="3.5"
          />
          <path
            d="M33 29 C38 15, 48 16, 50 24 C52 16, 62 15, 67 29 C59 24, 41 24, 33 29 Z"
            fill="#22C55E"
            stroke="#166534"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <ellipse cx="36" cy="44" rx="4.5" ry="9" fill="#FCA5A5" opacity="0.6" transform="rotate(-18 36 44)" />
          <circle cx="42" cy="46" r="2.2" fill="#FDE047" />
          <circle cx="56" cy="43" r="2.2" fill="#FDE047" />
          <circle cx="64" cy="56" r="2.2" fill="#FDE047" />
          <circle cx="46" cy="60" r="2.2" fill="#FDE047" />
          <circle cx="53" cy="73" r="2.2" fill="#FDE047" />
          <circle cx="38" cy="70" r="2.2" fill="#FDE047" />
        </svg>
      );

    case 'banana':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            {[
              { cx: 28, cy: 58, r: 15 },
              { cx: 52, cy: 40, r: 15 },
              { cx: 70, cy: 62, r: 15 },
            ].map((slice, i) => (
              <g key={i}>
                <circle cx={slice.cx} cy={slice.cy} r={slice.r} fill="#FACC15" stroke="#A16207" strokeWidth="2.8" />
                <circle cx={slice.cx} cy={slice.cy} r={slice.r - 3.5} fill="#FEF9C3" />
                <circle cx={slice.cx - 3} cy={slice.cy - 2} r="1.4" fill="#A16207" />
                <circle cx={slice.cx + 3} cy={slice.cy} r="1.4" fill="#A16207" />
                <circle cx={slice.cx} cy={slice.cy + 4} r="1.4" fill="#A16207" />
              </g>
            ))}
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M20 70 C32 85, 70 80, 84 40 C87 31, 83 20, 76 19 C73 18, 71 24, 68 32 C58 58, 34 64, 22 59 C16 57, 15 64, 20 70 Z"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M77 19 L82 12" stroke="#713F12" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M35 67 C50 65, 64 55, 72 38" stroke="#FEF08A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'maca':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <rect x="18" y="42" width="24" height="24" rx="6" fill="#FEF9C3" stroke="#DC2626" strokeWidth="3" transform="rotate(-10 30 54)" />
            <rect x="44" y="26" width="24" height="24" rx="6" fill="#FEF9C3" stroke="#DC2626" strokeWidth="3" transform="rotate(8 56 38)" />
            <rect x="52" y="54" width="24" height="24" rx="6" fill="#FEF9C3" stroke="#DC2626" strokeWidth="3" transform="rotate(14 64 66)" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M50 31 C33 22, 16 35, 19 57 C21 77, 36 88, 46 85 C49 84, 51 84, 54 85 C64 88, 79 77, 81 57 C84 35, 67 22, 50 31 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="3.5"
          />
          <path d="M50 30 C50 20, 54 14, 59 12" stroke="#713F12" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M52 21 C61 13, 72 16, 70 25 C63 28, 56 26, 52 21 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.5" />
          <ellipse cx="33" cy="46" rx="5" ry="10" fill="#FCA5A5" opacity="0.7" transform="rotate(-18 33 46)" />
        </svg>
      );

    case 'uva':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 14 L50 28" stroke="#713F12" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 20 C60 12, 72 15, 68 24 C60 28, 53 24, 50 20 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.5" />
          <circle cx="37" cy="40" r="11.5" fill="#9333EA" stroke="#581C87" strokeWidth="2.8" />
          <circle cx="57" cy="40" r="11.5" fill="#A855F7" stroke="#581C87" strokeWidth="2.8" />
          <circle cx="47" cy="55" r="11.5" fill="#9333EA" stroke="#581C87" strokeWidth="2.8" />
          <circle cx="66" cy="55" r="11.5" fill="#7E22CE" stroke="#581C87" strokeWidth="2.8" />
          <circle cx="33" cy="56" r="11.5" fill="#A855F7" stroke="#581C87" strokeWidth="2.8" />
          <circle cx="49" cy="72" r="11.5" fill="#9333EA" stroke="#581C87" strokeWidth="2.8" />
          <circle cx="34" cy="36" r="3" fill="#E9D5FF" opacity="0.8" />
          <circle cx="54" cy="36" r="3" fill="#E9D5FF" opacity="0.8" />
          <circle cx="44" cy="51" r="3" fill="#E9D5FF" opacity="0.8" />
        </svg>
      );

    case 'suco_laranja':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Striped straw */}
          <path d="M63 14 L54 44" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          <path d="M61 21 L59 27 M57 34 L55 39" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          {/* Orange wheel on rim */}
          <circle cx="71" cy="28" r="12" fill="#F97316" stroke="#9A3412" strokeWidth="2.8" />
          <circle cx="71" cy="28" r="8" fill="#FDBA74" />
          {/* Clear glass */}
          <path d="M30 28 L68 28 L63 85 C63 89, 35 89, 35 85 Z" fill="#F8FAFC" stroke="#64748B" strokeWidth="3.2" strokeLinejoin="round" />
          {/* Bright orange juice */}
          <path d="M33 42 L65 42 L61 83 C61 86, 37 86, 37 83 Z" fill="#FB923C" />
          <ellipse cx="49" cy="42" rx="16" ry="4" fill="#FDBA74" />
          {/* Ice cube */}
          <rect x="40" y="47" width="13" height="13" rx="3" fill="#FFFFFF" opacity="0.55" transform="rotate(-10 46 53)" />
        </svg>
      );

    case 'hortela':
    case 'manjericao':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M42 78 C20 66, 18 42, 42 26 C64 38, 66 64, 42 78 Z"
            fill="#22C55E"
            stroke="#166534"
            strokeWidth="3.2"
          />
          <path
            d="M54 80 C38 66, 44 42, 74 28 C86 48, 76 74, 54 80 Z"
            fill="#4ADE80"
            stroke="#166534"
            strokeWidth="3.2"
          />
          <path d="M42 78 L42 36 M54 78 L68 40" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'tomatinho':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <g transform="translate(-8, 6)">
              <circle cx="38" cy="52" r="18" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
              <circle cx="38" cy="52" r="13" fill="#FCA5A5" />
              <circle cx="34" cy="48" r="2.2" fill="#FDE047" />
              <circle cx="42" cy="54" r="2.2" fill="#FDE047" />
            </g>
            <g transform="translate(10, -4)">
              <circle cx="58" cy="48" r="18" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
              <circle cx="58" cy="48" r="13" fill="#FCA5A5" />
              <circle cx="55" cy="45" r="2.2" fill="#FDE047" />
              <circle cx="62" cy="51" r="2.2" fill="#FDE047" />
            </g>
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="56" r="28" fill="#EF4444" stroke="#991B1B" strokeWidth="3.5" />
          <path d="M38 30 L50 23 L62 30 L53 35 L50 18 L47 35 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="37" cy="46" rx="5" ry="9" fill="#FCA5A5" opacity="0.65" transform="rotate(-20 37 46)" />
        </svg>
      );

    case 'queijo':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <rect x="18" y="34" width="26" height="24" rx="6" fill="#FACC15" stroke="#A16207" strokeWidth="2.8" transform="rotate(-8 31 46)" />
            <rect x="48" y="26" width="26" height="24" rx="6" fill="#FDE047" stroke="#A16207" strokeWidth="2.8" transform="rotate(10 61 38)" />
            <rect x="38" y="54" width="26" height="24" rx="6" fill="#FACC15" stroke="#A16207" strokeWidth="2.8" transform="rotate(-4 51 66)" />
            <circle cx="30" cy="45" r="3" fill="#CA8A04" />
            <circle cx="62" cy="39" r="3" fill="#CA8A04" />
            <circle cx="50" cy="65" r="3" fill="#CA8A04" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Top face */}
          <path d="M16 50 L62 24 L84 42 L16 50 Z" fill="#FEF08A" stroke="#A16207" strokeWidth="3" strokeLinejoin="round" />
          {/* Front cheese wedge */}
          <path d="M16 50 L84 42 L84 74 L16 74 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="36" cy="62" r="5.5" fill="#CA8A04" />
          <circle cx="58" cy="54" r="6.5" fill="#CA8A04" />
          <circle cx="72" cy="64" r="4.5" fill="#CA8A04" />
          <circle cx="48" cy="40" r="3.5" fill="#EAB308" />
        </svg>
      );

    case 'massa_pizza':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Stretched round dough */}
          <circle cx="50" cy="56" r="32" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5" />
          <circle cx="50" cy="56" r="24" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 4" />
          {/* Cute wooden rolling pin */}
          <g transform="rotate(-24 50 48)">
            <rect x="20" y="39" width="60" height="16" rx="7" fill="#D99B58" stroke="#78350F" strokeWidth="2.8" />
            <rect x="8" y="43" width="12" height="8" rx="4" fill="#92400E" />
            <rect x="80" y="43" width="12" height="8" rx="4" fill="#92400E" />
          </g>
        </svg>
      );

    case 'molho_tomate':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Bowl of bright red sauce */}
          <path d="M22 48 C22 72, 34 82, 52 82 C70 82, 82 72, 82 48 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="3.2" />
          <ellipse cx="52" cy="48" rx="30" ry="11" fill="#EF4444" stroke="#991B1B" strokeWidth="2.8" />
          <path d="M40 46 Q52 52 64 45" stroke="#FCA5A5" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Little glossy tomato on the side */}
          <circle cx="28" cy="40" r="12" fill="#EF4444" stroke="#991B1B" strokeWidth="2.8" />
          <path d="M24 29 L28 24 L32 29" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="36" r="2.5" fill="#FCA5A5" />
        </svg>
      );

    case 'ovo':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Whole smiling farm egg on the left */}
          <path
            d="M36 20 C22 20, 14 42, 16 60 C18 72, 25 78, 36 78 C47 78, 54 72, 56 60 C58 42, 50 20, 36 20 Z"
            fill="#FFF7ED"
            stroke="#B45309"
            strokeWidth="3.2"
          />
          <ellipse cx="28" cy="39" rx="4" ry="7" fill="#FFFFFF" opacity="0.9" transform="rotate(-15 28 39)" />
          {/* Cracked sunny-side egg next to it so every child knows it's an egg */}
          <path
            d="M42 74 C40 60, 52 50, 68 52 C82 54, 90 64, 86 76 C82 86, 46 86, 42 74 Z"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="3"
          />
          <circle cx="65" cy="68" r="12" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <circle cx="61" cy="64" r="3.5" fill="#FEF08A" />
        </svg>
      );

    case 'aveia':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Golden wheat stalks behind bowl */}
          <path d="M68 42 L80 18" stroke="#A16207" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="76" cy="24" rx="4" ry="7" fill="#FACC15" stroke="#A16207" strokeWidth="2" transform="rotate(30 76 24)" />
          <ellipse cx="70" cy="31" rx="4" ry="7" fill="#FACC15" stroke="#A16207" strokeWidth="2" transform="rotate(30 70 31)" />
          {/* Cozy wooden bowl */}
          <path d="M18 50 C18 76, 33 84, 50 84 C67 84, 82 76, 82 50 Z" fill="#D99B58" stroke="#78350F" strokeWidth="3.2" />
          <ellipse cx="50" cy="50" rx="32" ry="12" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
          {/* Distinct oat flakes */}
          <ellipse cx="38" cy="49" rx="6" ry="3" fill="#D97706" transform="rotate(-18 38 49)" />
          <ellipse cx="52" cy="46" rx="6" ry="3" fill="#B45309" transform="rotate(14 52 46)" />
          <ellipse cx="62" cy="51" rx="6" ry="3" fill="#D97706" transform="rotate(-10 62 51)" />
          <ellipse cx="46" cy="54" rx="6" ry="3" fill="#B45309" transform="rotate(6 46 54)" />
        </svg>
      );

    case 'canela':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Rolled cinnamon sticks */}
          <g transform="rotate(-16 42 52)">
            <rect x="28" y="20" width="16" height="62" rx="7" fill="#9A3412" stroke="#431407" strokeWidth="3" />
            <ellipse cx="36" cy="24" rx="6" ry="3.5" fill="#FDBA74" stroke="#431407" strokeWidth="2" />
          </g>
          <g transform="rotate(16 58 52)">
            <rect x="52" y="20" width="16" height="62" rx="7" fill="#C2410C" stroke="#431407" strokeWidth="3" />
            <ellipse cx="60" cy="24" rx="6" ry="3.5" fill="#FDBA74" stroke="#431407" strokeWidth="2" />
          </g>
          {/* Cinnamon powder mound in front */}
          <path d="M24 78 C32 58, 68 58, 76 78 Z" fill="#B45309" stroke="#78350F" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="44" cy="70" r="2" fill="#FDE68A" />
          <circle cx="56" cy="72" r="2" fill="#FDE68A" />
        </svg>
      );

    case 'mel':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Wooden honey dipper */}
          <path d="M64 38 L80 18" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="78" cy="20" rx="8" ry="6" fill="#D97706" stroke="#78350F" strokeWidth="2.5" transform="rotate(-45 78 20)" />
          {/* Round honey pot */}
          <path
            d="M32 34 L64 34 C76 42, 78 72, 64 82 L32 82 C18 72, 20 42, 32 34 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="3.2"
          />
          {/* Honey drip over the rim */}
          <path d="M27 34 L69 34 C70 43, 62 47, 58 41 C54 49, 44 50, 41 42 C36 47, 28 44, 27 34 Z" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
          {/* Cute little honeybee */}
          <ellipse cx="24" cy="24" rx="8" ry="6" fill="#FACC15" stroke="#2D241E" strokeWidth="2" />
          <line x1="23" y1="18" x2="23" y2="30" stroke="#2D241E" strokeWidth="2.5" />
          <circle cx="20" cy="17" r="4" fill="#E0F2FE" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="27" cy="17" r="4" fill="#E0F2FE" stroke="#64748B" strokeWidth="1.5" />
        </svg>
      );

    case 'cenoura':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            {[
              { cx: 30, cy: 56, r: 14 },
              { cx: 52, cy: 40, r: 14 },
              { cx: 68, cy: 62, r: 14 },
            ].map((s, idx) => (
              <g key={idx}>
                <circle cx={s.cx} cy={s.cy} r={s.r} fill="#F97316" stroke="#9A3412" strokeWidth="2.8" />
                <circle cx={s.cx} cy={s.cy} r={s.r - 6} fill="#FED7AA" />
              </g>
            ))}
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M58 26 C64 13, 73 15, 68 28 C79 21, 86 30, 72 37" stroke="#22C55E" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path
            d="M62 28 C72 34, 68 48, 33 79 C27 85, 19 77, 25 71 C54 38, 52 24, 62 28 Z"
            fill="#F97316"
            stroke="#9A3412"
            strokeWidth="3.5"
          />
          <path d="M48 48 L54 54 M38 60 L43 65" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'oleo':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Bottle */}
          <path d="M36 32 L64 32 L69 78 C69 83, 31 83, 31 78 Z" fill="#FEF08A" stroke="#A16207" strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="42" y="17" width="16" height="15" rx="3" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          {/* Sunflower badge on bottle */}
          <circle cx="50" cy="58" r="11" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="50" cy="58" r="5" fill="#78350F" />
          {/* Golden drop highlight */}
          <ellipse cx="40" cy="48" rx="3" ry="8" fill="#FFFFFF" opacity="0.7" />
        </svg>
      );

    case 'farinha':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Puffy flour sack tied at neck */}
          <path d="M32 22 L42 30 L58 30 L68 22 C64 14, 36 14, 32 22 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
          <path
            d="M36 30 L64 30 C76 42, 78 68, 72 80 C66 84, 34 84, 28 80 C22 68, 24 42, 36 30 Z"
            fill="#FFFDF7"
            stroke="#92400E"
            strokeWidth="3.2"
          />
          {/* Ribbon tie */}
          <rect x="35" y="28" width="30" height="6" rx="3" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          {/* Golden wheat ear emblem on sack */}
          <path d="M50 68 L50 42" stroke="#D97706" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="44" cy="49" rx="3.5" ry="5.5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" transform="rotate(-30 44 49)" />
          <ellipse cx="56" cy="49" rx="3.5" ry="5.5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" transform="rotate(30 56 49)" />
          <ellipse cx="44" cy="59" rx="3.5" ry="5.5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" transform="rotate(-30 44 59)" />
          <ellipse cx="56" cy="59" rx="3.5" ry="5.5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" transform="rotate(30 56 59)" />
          {/* Spilled fluffy white flour mound & scoop */}
          <path d="M14 84 C20 68, 44 68, 50 84 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
        </svg>
      );

    case 'chocolate':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <rect x="18" y="38" width="24" height="22" rx="5" fill="#6D4C41" stroke="#3E2723" strokeWidth="2.8" transform="rotate(-12 30 49)" />
            <rect x="48" y="28" width="24" height="22" rx="5" fill="#795548" stroke="#3E2723" strokeWidth="2.8" transform="rotate(10 60 39)" />
            <rect x="40" y="56" width="24" height="22" rx="5" fill="#5D4037" stroke="#3E2723" strokeWidth="2.8" transform="rotate(-5 52 67)" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Chocolate squares sticking out top */}
          <rect x="26" y="18" width="48" height="44" rx="6" fill="#6D4C41" stroke="#3E2723" strokeWidth="3.2" />
          <line x1="26" y1="36" x2="74" y2="36" stroke="#3E2723" strokeWidth="2.8" />
          <line x1="42" y1="18" x2="42" y2="54" stroke="#3E2723" strokeWidth="2.8" />
          <line x1="58" y1="18" x2="58" y2="54" stroke="#3E2723" strokeWidth="2.8" />
          {/* Bright red & gold wrapper at bottom */}
          <path d="M23 48 L77 44 L77 82 L23 82 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M23 48 L77 44 L77 52 L23 56 Z" fill="#FACC15" />
        </svg>
      );

    case 'granulado':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Cute shaker/bowl */}
          <path d="M22 48 C22 74, 34 84, 50 84 C66 84, 78 74, 78 48 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="3.2" />
          <path d="M26 48 C34 32, 66 32, 74 48 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
          {/* Colorful & chocolate sprinkles */}
          <rect x="33" y="42" width="10" height="5" rx="2.5" fill="#5D4037" transform="rotate(20 38 44)" />
          <rect x="52" y="42" width="10" height="5" rx="2.5" fill="#EF4444" transform="rotate(-25 57 44)" />
          <rect x="42" y="34" width="10" height="5" rx="2.5" fill="#3B82F6" transform="rotate(10 47 36)" />
          <rect x="38" y="54" width="10" height="5" rx="2.5" fill="#22C55E" transform="rotate(-15 43 56)" />
          <rect x="55" y="55" width="10" height="5" rx="2.5" fill="#FACC15" transform="rotate(28 60 57)" />
          <rect x="48" y="65" width="10" height="5" rx="2.5" fill="#EC4899" transform="rotate(-10 53 67)" />
        </svg>
      );

    case 'acucar':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Silver spoon peeking out */}
          <path d="M62 34 L78 16" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="79" cy="15" rx="6" ry="4" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" transform="rotate(-40 79 15)" />
          {/* Stacked shiny white sugar cubes */}
          <rect x="32" y="24" width="16" height="16" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" transform="rotate(-8 40 32)" />
          <rect x="48" y="26" width="16" height="16" rx="3" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.5" transform="rotate(10 56 34)" />
          <rect x="40" y="36" width="16" height="16" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
          {/* Cute pastel pink sugar bowl ("açucareiro") */}
          <path d="M22 46 C22 72, 34 82, 50 82 C66 82, 78 72, 78 46 Z" fill="#F472B6" stroke="#BE185D" strokeWidth="3.2" />
          <rect x="18" y="42" width="64" height="8" rx="4" fill="#FBCFE8" stroke="#BE185D" strokeWidth="2.8" />
          {/* Cute heart + sparkle crystals so a 5-year-old knows it's sweet sugar */}
          <path d="M50 69 C43 63, 41 56, 46 54 C48 53, 50 55, 50 57 C50 55, 52 53, 54 54 C59 56, 57 63, 50 69 Z" fill="#FFFFFF" />
          <path d="M22 26 L24 20 L26 26 L32 28 L26 30 L24 36 L22 30 L16 28 Z" fill="#FACC15" />
          <circle cx="80" cy="40" r="2.5" fill="#FACC15" />
        </svg>
      );

    case 'leite':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Classic sky-blue & white milk carton with cow spots */}
          <path d="M22 36 L58 36 L58 84 L22 84 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M22 36 L31 20 L49 20 L58 36 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="33" y="14" width="14" height="6" rx="2" fill="#0284C7" />
          {/* Cow spots on milk carton */}
          <path d="M24 44 C31 44, 34 52, 27 56 C23 58, 22 52, 24 44 Z" fill="#1E293B" />
          <circle cx="48" cy="54" r="6" fill="#1E293B" />
          <path d="M32 68 C39 64, 46 72, 41 79 C35 82, 28 74, 32 68 Z" fill="#1E293B" />
          {/* Full glass of creamy milk next to carton */}
          <path d="M58 50 L84 50 L80 84 C80 86, 62 86, 62 84 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M60 57 L82 57 L79 82 L63 82 Z" fill="#FFFFFF" />
          <ellipse cx="71" cy="57" rx="11" ry="3" fill="#F8FAFC" stroke="#BAE6FD" strokeWidth="1.5" />
        </svg>
      );

    case 'manteiga':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <rect x="20" y="42" width="22" height="22" rx="5" fill="#FACC15" stroke="#A16207" strokeWidth="2.8" transform="rotate(-10 31 53)" />
            <rect x="46" y="30" width="22" height="22" rx="5" fill="#FEF08A" stroke="#A16207" strokeWidth="2.8" transform="rotate(12 57 41)" />
            <rect x="50" y="56" width="22" height="22" rx="5" fill="#FACC15" stroke="#A16207" strokeWidth="2.8" transform="rotate(6 61 67)" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="50" cy="70" rx="36" ry="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <rect x="26" y="42" width="44" height="24" rx="6" fill="#FACC15" stroke="#A16207" strokeWidth="3.2" />
          {/* Sliced pat in front */}
          <rect x="64" y="48" width="14" height="20" rx="4" fill="#FEF08A" stroke="#A16207" strokeWidth="2.8" transform="rotate(12 71 58)" />
          <rect x="31" y="46" width="16" height="6" rx="2" fill="#FEF9C3" />
        </svg>
      );

    case 'coco':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <circle cx="36" cy="54" r="18" fill="#78350F" stroke="#451A03" strokeWidth="3" />
            <circle cx="36" cy="54" r="12" fill="#FFFFFF" />
            <circle cx="64" cy="46" r="18" fill="#78350F" stroke="#451A03" strokeWidth="3" />
            <circle cx="64" cy="46" r="12" fill="#FFFFFF" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Palm leaf */}
          <path d="M56 26 C66 14, 82 18, 78 30 C70 30, 62 28, 56 26 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.5" />
          {/* Split tropical coconut */}
          <circle cx="50" cy="56" r="28" fill="#78350F" stroke="#451A03" strokeWidth="3.5" />
          <circle cx="50" cy="56" r="20" fill="#FFFFFF" />
          <circle cx="50" cy="56" r="13" fill="#E0F2FE" />
          {/* Splash drop */}
          <path d="M74 36 C78 30, 84 34, 82 40 C80 43, 74 41, 74 36 Z" fill="#38BDF8" />
        </svg>
      );

    case 'limao':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <circle cx="37" cy="54" r="19" fill="#22C55E" stroke="#166534" strokeWidth="3" />
            <circle cx="37" cy="54" r="14" fill="#BBF7D0" />
            <circle cx="63" cy="46" r="19" fill="#22C55E" stroke="#166534" strokeWidth="3" />
            <circle cx="63" cy="46" r="14" fill="#BBF7D0" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="50" cy="55" rx="29" ry="24" fill="#22C55E" stroke="#166534" strokeWidth="3.5" />
          <path d="M50 31 C58 18, 70 20, 65 29 C58 32, 52 31, 50 31 Z" fill="#4ADE80" stroke="#166534" strokeWidth="2.5" />
          <ellipse cx="37" cy="45" rx="5" ry="8" fill="#86EFAC" opacity="0.65" transform="rotate(-18 37 45)" />
        </svg>
      );

    case 'laranja':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <circle cx="37" cy="54" r="19" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
            <circle cx="37" cy="54" r="14" fill="#FED7AA" />
            <circle cx="63" cy="46" r="19" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
            <circle cx="63" cy="46" r="14" fill="#FED7AA" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="55" r="28" fill="#F97316" stroke="#9A3412" strokeWidth="3.5" />
          <path d="M50 27 C58 17, 70 20, 65 29" fill="#22C55E" stroke="#166534" strokeWidth="2.8" />
          <ellipse cx="37" cy="44" rx="5" ry="9" fill="#FED7AA" opacity="0.7" transform="rotate(-18 37 44)" />
        </svg>
      );

    case 'fuba':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Warm yellow cornmeal sack */}
          <path d="M32 22 L42 30 L58 30 L68 22 C64 14, 36 14, 32 22 Z" fill="#FDE047" stroke="#A16207" strokeWidth="3" strokeLinejoin="round" />
          <path
            d="M36 30 L64 30 C76 42, 78 68, 72 80 C66 84, 34 84, 28 80 C22 68, 24 42, 36 30 Z"
            fill="#FEF08A"
            stroke="#A16207"
            strokeWidth="3.2"
          />
          <rect x="35" y="28" width="30" height="6" rx="3" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
          {/* Little yellow corn cob emblem */}
          <ellipse cx="50" cy="56" rx="8" ry="13" fill="#FACC15" stroke="#A16207" strokeWidth="2.2" />
          <path d="M40 60 C42 70, 48 72, 50 72" stroke="#16A34A" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M60 60 C58 70, 52 72, 50 72" stroke="#16A34A" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'milho':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="50" cy="46" rx="17" ry="29" fill="#FACC15" stroke="#A16207" strokeWidth="3.2" />
          {/* Corn kernel grid lines */}
          <path d="M44 22 L44 68 M56 22 L56 68 M36 36 L64 36 M34 48 L66 48 M36 60 L64 60" stroke="#CA8A04" strokeWidth="1.8" opacity="0.7" />
          <path d="M31 54 C28 76, 42 84, 50 84 C43 69, 39 58, 31 54 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.8" />
          <path d="M69 54 C72 76, 58 84, 50 84 C57 69, 61 58, 69 54 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.8" />
        </svg>
      );

    case 'maracuja':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <circle cx="37" cy="54" r="20" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
            <circle cx="37" cy="54" r="14" fill="#FB923C" />
            <circle cx="33" cy="50" r="2.2" fill="#2D241E" />
            <circle cx="41" cy="56" r="2.2" fill="#2D241E" />
            <circle cx="63" cy="46" r="20" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
            <circle cx="63" cy="46" r="14" fill="#FB923C" />
            <circle cx="59" cy="44" r="2.2" fill="#2D241E" />
            <circle cx="66" cy="49" r="2.2" fill="#2D241E" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="40" cy="52" r="22" fill="#FACC15" stroke="#A16207" strokeWidth="3.2" />
          <path d="M40 30 L40 20" stroke="#713F12" strokeWidth="3.5" strokeLinecap="round" />
          {/* Halved passionfruit bursting with orange pulp & black seeds */}
          <circle cx="66" cy="60" r="20" fill="#FDE047" stroke="#A16207" strokeWidth="3.2" />
          <circle cx="66" cy="60" r="14" fill="#FB923C" />
          <circle cx="61" cy="56" r="2.2" fill="#2D241E" />
          <circle cx="70" cy="57" r="2.2" fill="#2D241E" />
          <circle cx="65" cy="65" r="2.2" fill="#2D241E" />
          <circle cx="72" cy="64" r="2" fill="#2D241E" />
        </svg>
      );

    case 'leite_condensado':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Classic tin can */}
          <rect x="24" y="24" width="42" height="56" rx="6" fill="#FEF9C3" stroke="#B45309" strokeWidth="3.2" />
          <ellipse cx="45" cy="24" rx="21" ry="5" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
          <rect x="24" y="40" width="42" height="24" fill="#EF4444" />
          {/* Cute sweet heart badge */}
          <path d="M45 58 C39 53, 37 47, 41 45 C43 44, 45 46, 45 48 C45 46, 47 44, 49 45 C53 47, 51 53, 45 58 Z" fill="#FFFFFF" />
          {/* Thick creamy ribbon pouring into spoon */}
          <path d="M62 28 C76 28, 78 50, 74 68" stroke="#FEF08A" strokeWidth="8" strokeLinecap="round" fill="none" />
          <ellipse cx="74" cy="74" rx="11" ry="6" fill="#F8FAFC" stroke="#64748B" strokeWidth="2.5" />
          <ellipse cx="74" cy="73" rx="7" ry="3.5" fill="#FEF08A" />
        </svg>
      );

    case 'doce_leite':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Wooden spoon sticking out */}
          <path d="M58 32 L76 14" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          {/* Cozy glass jar of caramel */}
          <rect x="26" y="34" width="46" height="48" rx="12" fill="#B45309" stroke="#78350F" strokeWidth="3.2" />
          <rect x="22" y="26" width="54" height="10" rx="5" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.8" />
          {/* Caramel drip */}
          <path d="M26 36 C32 48, 38 40, 44 50 C50 40, 60 48, 66 36 Z" fill="#D97706" />
          <circle cx="49" cy="60" r="10" fill="#FEF3C7" />
        </svg>
      );

    case 'goiabada':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <rect x="22" y="44" width="24" height="24" rx="5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" transform="rotate(-8 34 56)" />
            <rect x="52" y="34" width="24" height="24" rx="5" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3" transform="rotate(10 64 46)" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Ruby guava paste brick */}
          <rect x="18" y="44" width="54" height="34" rx="8" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3.2" />
          <rect x="24" y="50" width="20" height="8" rx="4" fill="#FCA5A5" opacity="0.45" />
          {/* Little green guava fruit badge */}
          <circle cx="72" cy="36" r="14" fill="#4ADE80" stroke="#166534" strokeWidth="2.8" />
          <circle cx="72" cy="36" r="7" fill="#FB7185" />
        </svg>
      );

    case 'batata':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <rect x="22" y="42" width="22" height="20" rx="6" fill="#FEF9C3" stroke="#A16207" strokeWidth="2.8" />
            <rect x="50" y="30" width="22" height="20" rx="6" fill="#FEF9C3" stroke="#A16207" strokeWidth="2.8" />
            <rect x="44" y="58" width="22" height="20" rx="6" fill="#FEF08A" stroke="#A16207" strokeWidth="2.8" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="44" cy="50" rx="26" ry="18" fill="#D97706" stroke="#78350F" strokeWidth="3.2" transform="rotate(-12 44 50)" />
          <ellipse cx="62" cy="64" rx="22" ry="15" fill="#F59E0B" stroke="#78350F" strokeWidth="3.2" transform="rotate(10 62 64)" />
          <circle cx="36" cy="46" r="2.2" fill="#78350F" />
          <circle cx="52" cy="48" r="2.2" fill="#78350F" />
          <circle cx="64" cy="64" r="2" fill="#78350F" />
        </svg>
      );

    case 'arroz':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Blue bowl */}
          <path d="M20 50 C20 75, 34 84, 50 84 C66 84, 80 75, 80 50 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3.2" />
          {/* Heaped fluffy rice mound */}
          <path d="M24 50 C30 28, 70 28, 76 50 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.8" />
          {/* Distinct rice grains */}
          <ellipse cx="40" cy="42" rx="4" ry="2" fill="#E2E8F0" transform="rotate(-20 40 42)" />
          <ellipse cx="52" cy="36" rx="4" ry="2" fill="#E2E8F0" transform="rotate(15 52 36)" />
          <ellipse cx="61" cy="44" rx="4" ry="2" fill="#E2E8F0" transform="rotate(-10 61 44)" />
          <ellipse cx="48" cy="45" rx="4" ry="2" fill="#E2E8F0" transform="rotate(25 48 45)" />
        </svg>
      );

    case 'feijao':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Warm steam curls */}
          <path d="M40 24 Q36 16 42 10 M58 24 Q54 16 60 10" stroke="#CBD5E1" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Cozy clay bean pot */}
          <path d="M22 48 C22 76, 35 84, 50 84 C65 84, 78 76, 78 48 Z" fill="#C2410C" stroke="#7C2D12" strokeWidth="3.2" />
          <ellipse cx="50" cy="48" rx="28" ry="11" fill="#78350F" stroke="#451A03" strokeWidth="2.8" />
          {/* Distinct glossy brown kidney beans */}
          <ellipse cx="40" cy="47" rx="5.5" ry="3.2" fill="#451A03" transform="rotate(-15 40 47)" />
          <ellipse cx="56" cy="45" rx="5.5" ry="3.2" fill="#451A03" transform="rotate(20 56 45)" />
          <ellipse cx="50" cy="51" rx="5.5" ry="3.2" fill="#92400E" stroke="#451A03" strokeWidth="1.5" />
        </svg>
      );

    case 'macarrao':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Plate/bowl */}
          <path d="M20 54 C20 76, 34 84, 50 84 C66 84, 80 76, 80 54 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="3.2" />
          {/* Twirling golden pasta */}
          <path d="M26 52 Q38 34 50 50 T74 52" stroke="#FACC15" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M30 43 Q45 28 60 46" stroke="#EAB308" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          {/* Cheerful silver fork twirling */}
          <path d="M52 38 L76 14" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M46 34 L54 42" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'pao':
      if (chopped) {
        return (
          <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <rect x="18" y="34" width="28" height="34" rx="9" fill="#FEF3C7" stroke="#B45309" strokeWidth="3.2" />
            <rect x="52" y="38" width="28" height="34" rx="9" fill="#FEF3C7" stroke="#B45309" strokeWidth="3.2" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Warm crusty pãozinho */}
          <rect x="18" y="36" width="64" height="34" rx="16" fill="#F59E0B" stroke="#92400E" strokeWidth="3.2" />
          <path d="M32 45 L44 57 M54 45 L66 57" stroke="#FEF3C7" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'presunto':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="50" cy="70" rx="34" ry="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.8" />
          <rect x="22" y="34" width="46" height="32" rx="10" fill="#F472B6" stroke="#BE185D" strokeWidth="3" transform="rotate(-6 45 50)" />
          <rect x="34" y="40" width="46" height="30" rx="10" fill="#F9A8D4" stroke="#BE185D" strokeWidth="3" transform="rotate(6 57 55)" />
          <ellipse cx="48" cy="52" rx="10" ry="4" fill="#FCE7F3" opacity="0.65" />
        </svg>
      );

    case 'polvilho':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Fluffy white bag */}
          <path d="M32 22 L42 30 L58 30 L68 22 C64 14, 36 14, 32 22 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <path
            d="M36 30 L64 30 C76 42, 78 68, 72 80 C66 84, 34 84, 28 80 C22 68, 24 42, 36 30 Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="3.2"
          />
          <rect x="35" y="28" width="30" height="6" rx="3" fill="#0284C7" />
          {/* Little puffed cheese-bread balls badge */}
          <circle cx="44" cy="58" r="7" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="56" cy="58" r="7" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="50" cy="49" r="7" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
        </svg>
      );

    case 'tapioca':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* White bowl of tapioca pearls */}
          <path d="M20 52 C20 75, 34 82, 50 82 C66 82, 80 75, 80 52 Z" fill="#10B981" stroke="#047857" strokeWidth="3.2" />
          <path d="M24 52 C32 34, 68 34, 76 52 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Folded crescent tapioca on top */}
          <path d="M30 48 C30 28, 70 28, 70 48 Z" fill="#FFFDF7" stroke="#94A3B8" strokeWidth="2.8" />
          <circle cx="44" cy="54" r="2.2" fill="#CBD5E1" />
          <circle cx="54" cy="56" r="2.2" fill="#CBD5E1" />
        </svg>
      );

    case 'iogurte':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Spoon dipping in */}
          <path d="M58 28 L74 12" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          {/* Yogurt cup */}
          <path d="M28 34 L72 34 L65 82 L35 82 Z" fill="#FFFDF7" stroke="#DB2777" strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="24" y="26" width="52" height="10" rx="5" fill="#F472B6" stroke="#DB2777" strokeWidth="2.8" />
          {/* Little strawberry badge */}
          <path d="M50 48 C43 48, 42 56, 46 64 C48 68, 52 68, 54 64 C58 56, 57 48, 50 48 Z" fill="#EF4444" />
          <path d="M45 48 L50 44 L55 48" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'baunilha':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Cute vanilla extract bottle */}
          <rect x="34" y="34" width="32" height="48" rx="8" fill="#78350F" stroke="#451A03" strokeWidth="3.2" />
          <rect x="41" y="18" width="18" height="16" rx="4" fill="#FACC15" stroke="#A16207" strokeWidth="2.8" />
          {/* Cream 5-petal vanilla flower on label */}
          <circle cx="50" cy="52" r="5" fill="#FEF9C3" />
          <circle cx="44" cy="56" r="5" fill="#FEF9C3" />
          <circle cx="56" cy="56" r="5" fill="#FEF9C3" />
          <circle cx="46" cy="63" r="5" fill="#FEF9C3" />
          <circle cx="54" cy="63" r="5" fill="#FEF9C3" />
          <circle cx="50" cy="58" r="3.5" fill="#FACC15" />
        </svg>
      );

    case 'confete':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="32" cy="42" r="10.5" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <circle cx="58" cy="34" r="10.5" fill="#FACC15" stroke="#A16207" strokeWidth="2.5" />
          <circle cx="66" cy="60" r="10.5" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.5" />
          <circle cx="40" cy="66" r="10.5" fill="#22C55E" stroke="#166534" strokeWidth="2.5" />
          <circle cx="50" cy="50" r="9.5" fill="#EC4899" stroke="#9D174D" strokeWidth="2.5" />
          <circle cx="29" cy="39" r="2.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="55" cy="31" r="2.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="63" cy="57" r="2.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="37" cy="63" r="2.5" fill="#FFFFFF" opacity="0.8" />
        </svg>
      );

    case 'creme_leite':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Carton */}
          <rect x="28" y="40" width="44" height="44" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="3.2" />
          <rect x="28" y="54" width="44" height="16" fill="#BBF7D0" />
          {/* Fluffy whipped cream swirl on top */}
          <path
            d="M32 42 C32 30, 68 30, 68 42 Z"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="2.5"
          />
          <path
            d="M38 34 C38 22, 62 22, 62 34 Z"
            fill="#F8FAFC"
            stroke="#94A3B8"
            strokeWidth="2.5"
          />
          <circle cx="50" cy="21" r="5" fill="#EF4444" />
        </svg>
      );

    case 'carne':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Frying pan / skillet */}
          <path d="M74 56 L92 52" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <path d="M18 52 C18 76, 32 82, 48 82 C64 82, 78 76, 78 52 Z" fill="#475569" stroke="#1E293B" strokeWidth="3" />
          <ellipse cx="48" cy="52" rx="28" ry="11" fill="#9A3412" stroke="#431407" strokeWidth="2.5" />
          {/* Savory meat crumbles & herbs */}
          <circle cx="38" cy="50" r="4" fill="#7C2D12" />
          <circle cx="52" cy="48" r="4.5" fill="#7C2D12" />
          <circle cx="58" cy="54" r="3.5" fill="#7C2D12" />
          <circle cx="46" cy="54" r="2.2" fill="#22C55E" />
        </svg>
      );
  }
};
