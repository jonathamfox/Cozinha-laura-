import React from 'react';
import type { Recipe } from '../data/recipes';

interface DishArtworkProps {
  recipe: Recipe;
  className?: string;
}

export const DishArtwork: React.FC<DishArtworkProps> = ({ recipe, className = 'w-48 h-48' }) => {
  const { id, visualStyle, primaryColor, secondaryColor } = recipe;

  switch (visualStyle) {
    case 'pizza':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="102" rx="54" ry="10" fill="#E2E8F0" opacity="0.65" />
          <circle cx="80" cy="58" r="48" fill="#D97706" stroke="#92400E" strokeWidth="4" />
          <circle cx="80" cy="58" r="40" fill={secondaryColor} />
          <circle cx="80" cy="58" r="35" fill="#FEF08A" />
          {/* Slice guide lines */}
          <line x1="80" y1="23" x2="80" y2="93" stroke="#EAB308" strokeWidth="1.5" opacity="0.55" />
          <line x1="45" y1="58" x2="115" y2="58" stroke="#EAB308" strokeWidth="1.5" opacity="0.55" />
          {/* Glossy tomato slices & basil */}
          <circle cx="63" cy="45" r="7.5" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <circle cx="96" cy="46" r="7.5" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <circle cx="67" cy="74" r="7.5" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <circle cx="95" cy="72" r="7.5" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <ellipse cx="80" cy="58" rx="9" ry="4.5" fill="#22C55E" stroke="#166534" strokeWidth="1.5" />
          <ellipse cx="64" cy="59" rx="6" ry="3.5" fill="#22C55E" transform="rotate(-25 64 59)" />
        </svg>
      );

    case 'pao_queijo':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="90" rx="58" ry="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          {/* Warm cheese buns */}
          <circle cx="54" cy="70" r="19" fill={primaryColor} stroke={secondaryColor} strokeWidth="3" />
          <circle cx="106" cy="70" r="19" fill={primaryColor} stroke={secondaryColor} strokeWidth="3" />
          <circle cx="80" cy="53" r="22" fill={primaryColor} stroke={secondaryColor} strokeWidth="3" />
          {/* Baked golden tops + cheese pull accent */}
          <ellipse cx="74" cy="44" rx="8" ry="4" fill="#FFFBEB" opacity="0.85" />
          <ellipse cx="50" cy="63" rx="6" ry="3" fill="#FFFBEB" opacity="0.7" />
          <ellipse cx="102" cy="63" rx="6" ry="3" fill="#FFFBEB" opacity="0.7" />
          <circle cx="82" cy="56" r="3" fill="#D97706" opacity="0.4" />
        </svg>
      );

    case 'sanduiche':
      if (id === 'misto_quente') {
        return (
          <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
            <ellipse cx="80" cy="92" rx="58" ry="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
            {/* Bottom toasted bread */}
            <rect x="38" y="66" width="84" height="17" rx="6" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
            {/* Pink ham slice */}
            <rect x="34" y="57" width="92" height="10" rx="5" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
            {/* Melted dripping yellow cheese */}
            <path
              d="M36 51 L124 51 L124 59 C116 65, 110 56, 102 64 C94 56, 86 67, 78 58 C68 65, 58 55, 50 62 C42 56, 36 59, 36 59 Z"
              fill="#FACC15"
              stroke="#CA8A04"
              strokeWidth="2"
            />
            {/* Top toasted bread with grill stripes */}
            <rect x="38" y="34" width="84" height="18" rx="7" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
            <line x1="52" y1="36" x2="62" y2="50" stroke="#92400E" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
            <line x1="74" y1="36" x2="84" y2="50" stroke="#92400E" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
            <line x1="96" y1="36" x2="106" y2="50" stroke="#92400E" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="92" rx="58" ry="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <rect x="40" y="68" width="80" height="16" rx="7" fill="#E9C46A" stroke="#92400E" strokeWidth="3" />
          {/* Crisp green lettuce wave */}
          <path d="M32 64 Q44 54 56 64 T80 64 T104 64 T128 64" stroke="#22C55E" strokeWidth="9" fill="none" strokeLinecap="round" />
          {/* Tomato & grated carrot */}
          <rect x="44" y="54" width="32" height="7" rx="3" fill="#EF4444" />
          <rect x="82" y="54" width="34" height="7" rx="3" fill="#F97316" />
          {/* Cheese slice */}
          <rect x="40" y="48" width="80" height="7" rx="3" fill="#FACC15" />
          {/* Top bread */}
          <rect x="40" y="32" width="80" height="17" rx="8" fill="#E9C46A" stroke="#92400E" strokeWidth="3" />
        </svg>
      );

    case 'macarrao':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          {/* Fork twirling pasta */}
          <path d="M98 16 L84 44" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          {/* Bowl */}
          <path d="M24 58 C24 94, 46 104, 80 104 C114 104, 136 94, 136 58 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3.5" />
          {/* Golden spaghetti swirls */}
          <path d="M34 58 Q56 36 80 54 T126 56" stroke="#FACC15" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M40 50 Q66 32 92 48 T118 52" stroke="#EAB308" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M36 62 Q68 48 100 62" stroke="#FDE047" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Rich red tomato sauce pool & basil */}
          <ellipse cx="80" cy="52" rx="22" ry="12" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <ellipse cx="76" cy="46" rx="7" ry="3.5" fill="#22C55E" stroke="#166534" strokeWidth="1.5" />
          <ellipse cx="87" cy="48" rx="6" ry="3" fill="#4ADE80" stroke="#166534" strokeWidth="1.5" />
        </svg>
      );

    case 'tapioca':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="88" rx="58" ry="17" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          {/* Half-moon white tapioca */}
          <path d="M32 76 C32 34, 128 34, 128 76 Z" fill="#FFFDF7" stroke="#94A3B8" strokeWidth="3" />
          {/* Melted golden cheese & tomato peeking out the folded seam */}
          <path
            d="M38 75 C52 84, 62 74, 74 84 C86 74, 98 85, 110 75 L122 75"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="64" cy="64" r="3" fill="#E2E8F0" />
          <circle cx="94" cy="60" r="3" fill="#E2E8F0" />
        </svg>
      );

    case 'omelete':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="82" rx="58" ry="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          <path d="M32 76 C32 40, 128 40, 128 76 C128 89, 32 89, 32 76 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.2" />
          {/* Colorful tomato, cheese & basil bits */}
          <circle cx="60" cy="62" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <circle cx="96" cy="64" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <ellipse cx="78" cy="56" rx="8" ry="4" fill="#22C55E" />
          <rect x="74" y="68" width="12" height="7" rx="3" fill="#FEF08A" />
        </svg>
      );

    case 'tigela_creme':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          {/* Bowl */}
          <path d="M26 54 C26 94, 46 104, 80 104 C114 104, 134 94, 134 54 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3.5" />
          <ellipse cx="80" cy="54" rx="54" ry="18" fill={primaryColor} stroke={secondaryColor} strokeWidth="2.8" />
          {/* Recipe-specific unmistakable top */}
          {id === 'pure_batata' ? (
            <>
              <rect x="69" y="45" width="22" height="14" rx="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
              <ellipse cx="88" cy="48" rx="6" ry="3" fill="#22C55E" />
            </>
          ) : (
            <>
              {/* Arroz doce / Canjica cinnamon stick & creamy swirl */}
              <rect x="84" y="34" width="26" height="7" rx="3.5" fill="#9A3412" stroke="#431407" strokeWidth="1.8" transform="rotate(-24 97 37)" />
              <circle cx="66" cy="52" r="2.5" fill="#9A3412" />
              <circle cx="78" cy="58" r="2.5" fill="#9A3412" />
              <circle cx="90" cy="54" r="2.5" fill="#9A3412" />
              {id === 'canjica_doce' && (
                <>
                  <circle cx="60" cy="56" r="4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
                  <circle cx="74" cy="49" r="4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
                </>
              )}
            </>
          )}
        </svg>
      );

    case 'prato_arroz_feijao':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <circle cx="80" cy="60" r="50" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="4" />
          {/* Fluffy white rice half */}
          <path d="M39 60 A41 41 0 0 1 80 19 L80 101 A41 41 0 0 1 39 60 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          {/* Rich brown beans half */}
          <path d="M80 19 A41 41 0 0 1 121 60 A41 41 0 0 1 80 101 Z" fill="#78350F" />
          {/* Rice grains */}
          <ellipse cx="58" cy="44" rx="4" ry="2" fill="#E2E8F0" transform="rotate(-20 58 44)" />
          <ellipse cx="64" cy="62" rx="4" ry="2" fill="#E2E8F0" transform="rotate(15 64 62)" />
          {/* Bean highlights & carrot/tomato */}
          <ellipse cx="98" cy="48" rx="5.5" ry="3.2" fill="#451A03" transform="rotate(-15 98 48)" />
          <ellipse cx="102" cy="68" rx="5.5" ry="3.2" fill="#451A03" transform="rotate(20 102 68)" />
          <circle cx="56" cy="76" r="7" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <circle cx="68" cy="36" r="6" fill="#F97316" />
        </svg>
      );

    case 'esfiha':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="88" rx="58" ry="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          {/* Golden baked crust */}
          <circle cx="80" cy="58" r="37" fill="#F59E0B" stroke="#B45309" strokeWidth="3.2" />
          {/* Spiced meat filling */}
          <circle cx="80" cy="58" r="25" fill="#9A3412" />
          <circle cx="72" cy="52" r="4.5" fill="#EF4444" />
          <circle cx="89" cy="62" r="4.5" fill="#EF4444" />
          <ellipse cx="84" cy="49" rx="5" ry="2.8" fill="#22C55E" />
          {/* Lime wedge beside esfiha */}
          <circle cx="116" cy="78" r="10" fill="#22C55E" stroke="#166534" strokeWidth="2" />
          <circle cx="116" cy="78" r="6.5" fill="#BBF7D0" />
        </svg>
      );

    case 'pipoca':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          {/* Fluffy white & buttered popcorn clouds */}
          <circle cx="56" cy="42" r="13" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
          <circle cx="80" cy="30" r="14" fill="#FEF9C3" stroke="#D97706" strokeWidth="2" />
          <circle cx="104" cy="42" r="13" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
          <circle cx="68" cy="44" r="11" fill="#FDE047" />
          <circle cx="92" cy="44" r="11" fill="#FEF08A" />
          {/* Classic striped red-and-white popcorn tub */}
          <path d="M46 48 L114 48 L104 106 L56 106 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M62 48 L74 48 L71 106 L61 106 Z" fill="#FFFFFF" />
          <path d="M86 48 L98 48 L95 106 L85 106 Z" fill="#FFFFFF" />
        </svg>
      );

    case 'bolo_redondo':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          {/* Cake stand */}
          <ellipse cx="80" cy="98" rx="56" ry="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3.2" />
          {/* Cake body */}
          <rect x="36" y="46" width="88" height="48" rx="12" fill={primaryColor} stroke="#78350F" strokeWidth="2.8" />
          {/* Frosting drip */}
          <path
            d="M36 50 C36 34, 124 34, 124 50 L124 61 C116 69, 108 58, 100 66 C92 74, 84 60, 76 68 C68 75, 60 60, 52 67 C44 71, 36 61, 36 61 Z"
            fill={secondaryColor}
          />
          {/* Recipe-specific cake toppers so each cake is immediately recognizable */}
          {id === 'bolo_morango' && (
            <>
              <path d="M64 26 C57 26, 56 35, 60 41 C62 44, 66 44, 68 41 C72 35, 71 26, 64 26 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
              <path d="M96 26 C89 26, 88 35, 92 41 C94 44, 98 44, 100 41 C104 35, 103 26, 96 26 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
              <circle cx="80" cy="36" r="7" fill="#FFFFFF" />
            </>
          )}
          {id === 'bolo_cenoura' && (
            <>
              <path d="M88 26 C92 18, 98 20, 95 28" stroke="#16A34A" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M90 28 C94 31, 90 38, 72 44 C69 45, 67 42, 70 40 C83 32, 85 26, 90 28 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
            </>
          )}
          {id === 'bolo_chocolate' && (
            <>
              <rect x="64" y="29" width="14" height="12" rx="2" fill="#4E342E" stroke="#2D1E1B" strokeWidth="1.8" transform="rotate(-12 71 35)" />
              <rect x="84" y="28" width="14" height="12" rx="2" fill="#5D4037" stroke="#2D1E1B" strokeWidth="1.8" transform="rotate(14 91 34)" />
              <rect x="52" y="48" width="6" height="3" rx="1.5" fill="#FDE047" />
              <rect x="100" y="48" width="6" height="3" rx="1.5" fill="#F472B6" />
              <rect x="78" y="47" width="6" height="3" rx="1.5" fill="#60A5FA" />
            </>
          )}
          {id === 'bolo_laranja' && (
            <>
              <circle cx="72" cy="35" r="10" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
              <circle cx="72" cy="35" r="6.5" fill="#FED7AA" />
              <circle cx="92" cy="37" r="9" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
              <circle cx="92" cy="37" r="5.5" fill="#FED7AA" />
            </>
          )}
          {id === 'bolo_limao' && (
            <>
              <circle cx="80" cy="34" r="11" fill="#22C55E" stroke="#166534" strokeWidth="2.2" />
              <circle cx="80" cy="34" r="7.5" fill="#BBF7D0" />
              <ellipse cx="95" cy="37" rx="6" ry="3.5" fill="#4ADE80" stroke="#166534" strokeWidth="1.5" />
            </>
          )}
          {id === 'bolo_banana' && (
            <>
              <circle cx="64" cy="38" r="8" fill="#FEF08A" stroke="#A16207" strokeWidth="2" />
              <circle cx="80" cy="35" r="8.5" fill="#FEF08A" stroke="#A16207" strokeWidth="2" />
              <circle cx="96" cy="38" r="8" fill="#FEF08A" stroke="#A16207" strokeWidth="2" />
            </>
          )}
          {id === 'bolo_coco' && (
            <>
              <ellipse cx="64" cy="40" rx="5" ry="2.2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" transform="rotate(-15 64 40)" />
              <ellipse cx="80" cy="36" rx="6" ry="2.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
              <ellipse cx="96" cy="40" rx="5" ry="2.2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" transform="rotate(15 96 40)" />
              <circle cx="80" cy="30" r="8" fill="#78350F" />
              <circle cx="80" cy="30" r="5" fill="#FFFFFF" />
            </>
          )}
          {id === 'bolo_fuba' && (
            <>
              <rect x="60" y="34" width="12" height="10" rx="2.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
              <rect x="86" y="35" width="12" height="10" rx="2.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
            </>
          )}
          {id === 'bolo_milho' && (
            <>
              <circle cx="66" cy="38" r="4.5" fill="#FACC15" stroke="#A16207" strokeWidth="1.5" />
              <circle cx="80" cy="36" r="4.5" fill="#FACC15" stroke="#A16207" strokeWidth="1.5" />
              <circle cx="94" cy="38" r="4.5" fill="#FACC15" stroke="#A16207" strokeWidth="1.5" />
            </>
          )}
          {id === 'preview' && (
            <>
              <circle cx="72" cy="44" r="4" fill="#FFFFFF" opacity="0.6" />
              <circle cx="94" cy="46" r="3" fill="#FFFFFF" opacity="0.6" />
            </>
          )}
        </svg>
      );

    case 'cupcake':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="103" rx="34" ry="7" fill="#E2E8F0" opacity="0.7" />
          {/* Pleated cup */}
          <path d="M50 66 L110 66 L101 102 L59 102 Z" fill={primaryColor} stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
          <line x1="65" y1="68" x2="68" y2="100" stroke="#B45309" strokeWidth="2" opacity="0.45" />
          <line x1="80" y1="68" x2="80" y2="100" stroke="#B45309" strokeWidth="2" opacity="0.45" />
          <line x1="95" y1="68" x2="92" y2="100" stroke="#B45309" strokeWidth="2" opacity="0.45" />
          {/* Fluffy swirled frosting */}
          <path d="M44 66 C44 46, 116 46, 116 66 Z" fill={secondaryColor} stroke="#9D174D" strokeWidth="2.8" />
          <path d="M54 50 C54 32, 106 32, 106 50 Z" fill={secondaryColor} stroke="#9D174D" strokeWidth="2.5" />
          <circle cx="80" cy="24" r="8" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <circle cx="68" cy="54" r="3.2" fill="#FDE047" />
          <circle cx="92" cy="56" r="3.2" fill="#60A5FA" />
          <circle cx="80" cy="44" r="3.2" fill="#4ADE80" />
        </svg>
      );

    case 'docinhos':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="92" rx="58" ry="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          {/* 3 Truffles in cute pleated paper cups (forminhas) */}
          {[
            { cx: 52, cy: 68, cup: id === 'beijinho' ? '#F472B6' : '#E85D4A' },
            { cx: 108, cy: 68, cup: id === 'beijinho' ? '#F472B6' : '#E85D4A' },
            { cx: 80, cy: 52, cup: id === 'beijinho' ? '#EC4899' : '#D97706' },
          ].map((item, idx) => (
            <g key={idx}>
              <circle cx={item.cx} cy={item.cy} r="17" fill={primaryColor} stroke={secondaryColor} strokeWidth="2.5" />
              <path
                d={`M${item.cx - 17} ${item.cy + 4} L${item.cx + 17} ${item.cy + 4} L${item.cx + 13} ${item.cy + 19} L${item.cx - 13} ${item.cy + 19} Z`}
                fill={item.cup}
                stroke="#9D174D"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {id === 'beijinho' ? (
                <>
                  <circle cx={item.cx} cy={item.cy - 10} r="2.8" fill="#78350F" />
                  <circle cx={item.cx - 6} cy={item.cy - 3} r="2" fill="#CBD5E1" />
                  <circle cx={item.cx + 6} cy={item.cy - 4} r="2" fill="#CBD5E1" />
                </>
              ) : (
                <>
                  <rect x={item.cx - 8} y={item.cy - 8} width="5" height="2.5" rx="1" fill="#FDE047" transform={`rotate(20 ${item.cx} ${item.cy})`} />
                  <rect x={item.cx + 2} y={item.cy - 6} width="5" height="2.5" rx="1" fill="#F472B6" transform={`rotate(-18 ${item.cx} ${item.cy})`} />
                  <rect x={item.cx - 2} y={item.cy - 1} width="5" height="2.5" rx="1" fill="#60A5FA" />
                </>
              )}
            </g>
          ))}
        </svg>
      );

    case 'pudim':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="95" rx="58" ry="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          {/* Golden caramel pool */}
          <ellipse cx="80" cy="91" rx="42" ry="7" fill="#B45309" opacity="0.55" />
          <path d="M44 90 L57 40 L103 40 L116 90 Z" fill="#FDE68A" stroke="#CA8A04" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Glossy caramel glaze */}
          <path d="M55 40 C55 32, 105 32, 105 40 L108 54 C98 63, 90 50, 80 58 C70 65, 62 52, 52 57 Z" fill="#B45309" />
          <ellipse cx="72" cy="40" rx="8" ry="2.5" fill="#FDE047" opacity="0.55" />
        </svg>
      );

    case 'taca_sobremesa':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          {/* Dessert glass stem & base */}
          <rect x="74" y="82" width="12" height="18" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <ellipse cx="80" cy="102" rx="25" ry="6" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
          {id === 'pave_chocolate' ? (
            <>
              {/* Clear glass showing distinct layered cake/cream/chocolate */}
              <path d="M44 40 L116 40 L102 82 L58 82 Z" fill="#FFFBEB" stroke="#94A3B8" strokeWidth="3" strokeLinejoin="round" />
              <path d="M48 48 L112 48 L108 60 L52 60 Z" fill="#5D4037" />
              <path d="M53 64 L107 64 L103 74 L57 74 Z" fill="#8D6E63" />
              <circle cx="80" cy="34" r="9" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            </>
          ) : id === 'gelatina_colorida' ? (
            <>
              <path d="M44 40 L116 40 L102 82 L58 82 Z" fill="#FFE4E6" stroke="#94A3B8" strokeWidth="3" strokeLinejoin="round" />
              {/* Colorful jewel gelatin cubes */}
              <rect x="56" y="48" width="14" height="12" rx="3" fill="#EF4444" transform="rotate(-8 63 54)" />
              <rect x="74" y="46" width="14" height="12" rx="3" fill="#FACC15" transform="rotate(10 81 52)" />
              <rect x="90" y="50" width="13" height="12" rx="3" fill="#9333EA" transform="rotate(-10 96 56)" />
              <rect x="64" y="64" width="14" height="12" rx="3" fill="#22C55E" transform="rotate(8 71 70)" />
              <rect x="82" y="64" width="14" height="12" rx="3" fill="#F97316" transform="rotate(-6 89 70)" />
              <circle cx="80" cy="35" r="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            </>
          ) : id === 'mousse_maracuja' ? (
            <>
              <path d="M44 42 L116 42 L102 82 L58 82 Z" fill="#FEF08A" stroke="#94A3B8" strokeWidth="3" strokeLinejoin="round" />
              <ellipse cx="80" cy="42" rx="36" ry="8" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
              {/* Orange passionfruit pulp + black seeds */}
              <ellipse cx="80" cy="41" rx="20" ry="5" fill="#FB923C" />
              <circle cx="72" cy="41" r="2" fill="#2D241E" />
              <circle cx="80" cy="43" r="2" fill="#2D241E" />
              <circle cx="88" cy="40" r="2" fill="#2D241E" />
              <ellipse cx="96" cy="34" rx="6" ry="3" fill="#22C55E" />
            </>
          ) : (
            <>
              {/* Sorvete de morango / Taça doce */}
              <path d="M46 44 L114 44 L102 82 L58 82 Z" fill={primaryColor} stroke="#94A3B8" strokeWidth="3" strokeLinejoin="round" />
              <circle cx="70" cy="36" r="14" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
              <circle cx="92" cy="38" r="12" fill="#FB7185" stroke="#BE185D" strokeWidth="2" />
              <path d="M80 22 C74 22, 74 30, 77 35 C79 37, 81 37, 83 35 C86 30, 86 22, 80 22 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
            </>
          )}
        </svg>
      );

    case 'churros':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="94" rx="56" ry="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          <rect x="46" y="34" width="16" height="58" rx="8" fill="#D97706" stroke="#78350F" strokeWidth="2.8" transform="rotate(-12 54 63)" />
          <rect x="72" y="30" width="16" height="60" rx="8" fill="#F59E0B" stroke="#78350F" strokeWidth="2.8" />
          <rect x="98" y="36" width="16" height="56" rx="8" fill="#D97706" stroke="#78350F" strokeWidth="2.8" transform="rotate(12 106 64)" />
          {/* Glossy caramel doce-de-leite dip */}
          <circle cx="80" cy="32" r="10" fill="#92400E" stroke="#451A03" strokeWidth="2" />
          <circle cx="56" cy="38" r="7" fill="#92400E" />
        </svg>
      );

    case 'cookie':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="92" rx="58" ry="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          <circle cx="62" cy="64" r="24" fill={primaryColor} stroke="#92400E" strokeWidth="3" />
          <circle cx="100" cy="68" r="24" fill={primaryColor} stroke="#92400E" strokeWidth="3" />
          {id === 'bolacha_goiabinha' ? (
            <>
              <circle cx="62" cy="64" r="9.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
              <circle cx="100" cy="68" r="9.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
            </>
          ) : id === 'biscoito_limao' ? (
            <>
              <circle cx="62" cy="64" r="12" fill="#FFFFFF" opacity="0.85" />
              <circle cx="100" cy="68" r="12" fill="#FFFFFF" opacity="0.85" />
              <circle cx="62" cy="64" r="5" fill="#22C55E" />
              <circle cx="100" cy="68" r="5" fill="#22C55E" />
            </>
          ) : id === 'bolacha_mel' ? (
            <>
              <path d="M48 56 Q62 72 76 58" stroke="#FACC15" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M86 62 Q100 76 114 62" stroke="#FACC15" strokeWidth="4" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="55" cy="56" r="4.2" fill={secondaryColor} />
              <circle cx="68" cy="68" r="4.2" fill={secondaryColor} />
              <circle cx="56" cy="72" r="3.2" fill={secondaryColor} />
              <circle cx="95" cy="61" r="4.2" fill={secondaryColor} />
              <circle cx="107" cy="74" r="4.2" fill={secondaryColor} />
              <circle cx="96" cy="76" r="3.2" fill={secondaryColor} />
            </>
          )}
        </svg>
      );

    case 'bolacha_recheada':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="92" rx="56" ry="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          <ellipse cx="80" cy="76" rx="36" ry="12" fill={primaryColor} stroke="#2D241E" strokeWidth="2.8" />
          <ellipse cx="80" cy="66" rx="35" ry="10" fill={secondaryColor} stroke="#E2E8F0" strokeWidth="1.5" />
          <ellipse cx="80" cy="56" rx="36" ry="12" fill={primaryColor} stroke="#2D241E" strokeWidth="2.8" />
          <circle cx="68" cy="55" r="2.5" fill="#8D6E63" />
          <circle cx="80" cy="58" r="2.5" fill="#8D6E63" />
          <circle cx="92" cy="55" r="2.5" fill="#8D6E63" />
        </svg>
      );

    case 'biscoito_polvilho':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="90" rx="56" ry="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          <circle cx="60" cy="62" r="20" fill="none" stroke="#FFFDF7" strokeWidth="13" />
          <circle cx="60" cy="62" r="20" fill="none" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="100" cy="66" r="20" fill="none" stroke="#FFFDF7" strokeWidth="13" />
          <circle cx="100" cy="66" r="20" fill="none" stroke="#D97706" strokeWidth="2.5" />
        </svg>
      );

    case 'salada_bowl':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          {/* Colorful fruit pieces inside bowl */}
          {id === 'iogurte_frutas' ? (
            <>
              <ellipse cx="80" cy="54" rx="52" ry="18" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2.5" />
              <circle cx="58" cy="48" r="10" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
              <circle cx="80" cy="44" r="10" fill="#FEF08A" stroke="#A16207" strokeWidth="2" />
              <circle cx="102" cy="50" r="10" fill="#9333EA" stroke="#581C87" strokeWidth="2" />
            </>
          ) : (
            <>
              <circle cx="56" cy="48" r="13" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
              <circle cx="80" cy="44" r="13" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
              <circle cx="104" cy="50" r="13" fill="#22C55E" stroke="#166534" strokeWidth="2" />
            </>
          )}
          <path d="M26 56 C26 94, 46 104, 80 104 C114 104, 134 94, 134 56 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3.5" />
        </svg>
      );

    case 'panqueca':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="94" rx="56" ry="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          <ellipse cx="80" cy="78" rx="41" ry="12" fill={secondaryColor} stroke="#92400E" strokeWidth="2.2" />
          <ellipse cx="80" cy="64" rx="41" ry="12" fill={primaryColor} stroke="#92400E" strokeWidth="2.2" />
          <ellipse cx="80" cy="50" rx="41" ry="12" fill={primaryColor} stroke="#92400E" strokeWidth="2.2" />
          {/* Golden honey drip & banana slice */}
          <path d="M62 46 Q80 62 98 46" stroke="#F59E0B" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="80" cy="44" r="8.5" fill="#FEF08A" stroke="#A16207" strokeWidth="2" />
        </svg>
      );

    case 'copo_bebida':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          {/* Striped straw */}
          <path d="M94 14 L76 62" stroke="#EF4444" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M90 24 L88 30 M84 39 L82 45" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          {/* Garnish on rim: strawberry for vitamina_morango, orange wheel for suco_laranja */}
          {id === 'vitamina_morango' ? (
            <path d="M104 20 C97 20, 96 29, 100 36 C102 39, 106 39, 108 36 C112 29, 111 20, 104 20 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          ) : (
            <>
              <circle cx="104" cy="30" r="11" fill="#F97316" stroke="#9A3412" strokeWidth="2.2" />
              <circle cx="104" cy="30" r="7" fill="#FED7AA" />
            </>
          )}
          {/* Clear glass */}
          <path d="M54 30 L106 30 L97 102 L63 102 Z" fill="#F8FAFC" stroke="#64748B" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M57 46 L103 46 L95 98 L65 98 Z" fill={primaryColor} />
          <ellipse cx="80" cy="46" rx="23" ry="4.5" fill="#FFFFFF" opacity="0.4" />
        </svg>
      );

    case 'waffle':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="94" rx="56" ry="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          <rect x="44" y="42" width="72" height="46" rx="11" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
          <path d="M62 44 L62 86 M80 44 L80 86 M98 44 L98 86 M46 58 L114 58 M46 74 L114 74" stroke="#92400E" strokeWidth="2.5" />
          {/* Strawberry & honey topping */}
          <path d="M80 34 C73 34, 72 44, 76 50 C78 53, 82 53, 84 50 C88 44, 87 34, 80 34 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
        </svg>
      );

    case 'pao_chapa':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <ellipse cx="80" cy="90" rx="56" ry="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.2" />
          <rect x="36" y="46" width="88" height="36" rx="15" fill="#F59E0B" stroke="#92400E" strokeWidth="3.2" />
          <rect x="48" y="54" width="64" height="12" rx="6" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
          <ellipse cx="80" cy="52" rx="12" ry="4" fill="#FDE047" />
        </svg>
      );

    case 'espetinho':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <line x1="24" y1="60" x2="136" y2="60" stroke="#92400E" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="52" cy="60" r="14.5" fill="#EF4444" stroke="#991B1B" strokeWidth="2.8" />
          <circle cx="80" cy="60" r="14.5" fill="#FACC15" stroke="#A16207" strokeWidth="2.8" />
          <circle cx="108" cy="60" r="14.5" fill="#9333EA" stroke="#581C87" strokeWidth="2.8" />
          <circle cx="48" cy="55" r="3" fill="#FCA5A5" opacity="0.8" />
          <circle cx="76" cy="55" r="3" fill="#FEF9C3" opacity="0.8" />
          <circle cx="104" cy="55" r="3" fill="#E9D5FF" opacity="0.8" />
        </svg>
      );
  }
};
