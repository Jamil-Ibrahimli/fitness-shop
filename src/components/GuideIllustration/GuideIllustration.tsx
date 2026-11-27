import type { GuideIllustration as Kind } from '../../data/types'
import styles from './GuideIllustration.module.css'

/** Линейные иллюстрации гайдов: один стиль, одна акцентная деталь. */
export function GuideIllustration({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <svg
      className={[styles.svg, className].filter(Boolean).join(' ')}
      viewBox="0 0 240 180"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {kind === 'plate' && (
        <g>
          {/* тарелка: половина — овощи, четверть — белок, четверть — гарнир */}
          <circle cx="120" cy="92" r="62" />
          <circle cx="120" cy="92" r="50" />
          <path d="M120 42v100M120 92h50" />
          <path className={styles.accent} d="M120 92h50a50 50 0 0 0-50-50z" />
          <path d="M84 70c6-4 12 0 10 6M78 92c6-4 12 0 10 6M86 112c6-4 12 0 10 6M100 84c6-4 12 0 10 6M98 104c6-4 12 0 10 6" />
          <path d="M132 108h4M146 104h4M140 118h4M154 114h4M136 128h4" />
          {/* вилка и нож */}
          <path d="M34 34v40M28 34v18a6 6 0 0 0 12 0V34M34 74v76" />
          <path d="M206 34c-8 6-8 34 0 40v76" />
        </g>
      )}

      {kind === 'protein' && (
        <g>
          {/* гантель + шкала 1,6–2,2 */}
          <path d="M40 70h160" />
          <rect x="52" y="44" width="14" height="52" />
          <rect x="66" y="52" width="10" height="36" />
          <rect className={styles.accent} x="174" y="44" width="14" height="52" />
          <rect x="164" y="52" width="10" height="36" />
          <path d="M40 132h160" />
          <path d="M40 126v12M80 128v8M120 126v12M160 128v8M200 126v12" />
          <path className={styles.accentStroke} d="M104 132h56" strokeWidth="6" />
          <path d="M104 148v-6M160 148v-6" />
        </g>
      )}

      {kind === 'clock' && (
        <g>
          {/* часы и шейкер */}
          <circle cx="92" cy="92" r="56" />
          <path d="M92 44v8M92 132v8M44 92h8M132 92h8M58 58l5 5M121 121l5 5M126 58l-5 5M63 121l-5 5" />
          <path d="M92 92V62" />
          <path className={styles.accentStroke} d="M92 92l24 14" strokeWidth="4" />
          <circle cx="92" cy="92" r="3" fill="currentColor" />
          <path d="M168 54h40v14h-40z" />
          <path d="M164 68h48l-6 86h-36z" />
          <path d="M168 92h40M169 112h38" strokeDasharray="3 5" />
          <path className={styles.accent} d="M171 128h34l-2 26h-30z" />
        </g>
      )}

      {kind === 'scoops' && (
        <g>
          {/* две мерные ложки: маленькая горка протеина и большая гора гейнера */}
          <path d="M30 120h64a32 32 0 0 1-64 0z" />
          <path d="M94 120l26 8" />
          <path d="M40 120c4-12 40-12 44 0" />
          <path d="M130 120h80a40 40 0 0 1-80 0z" />
          <path d="M210 120l22 8" />
          <path className={styles.accent} d="M136 120c4-48 64-48 68 0z" />
          <path d="M46 160h32M146 160h48" />
          <path d="M62 30v40M54 62l8 8 8-8" />
          <path d="M170 18v40M162 50l8 8 8-8" />
        </g>
      )}

      {kind === 'bolt' && (
        <g>
          {/* банка креатина и молния */}
          <rect x="44" y="34" width="72" height="20" />
          <path d="M38 54h84v104H38z" />
          <rect x="38" y="86" width="84" height="38" />
          <path d="M50 100h40M50 112h24" />
          <path className={styles.accent} d="M176 22l-36 74h28l-16 62 46-86h-30l18-50z" />
        </g>
      )}
    </svg>
  )
}
