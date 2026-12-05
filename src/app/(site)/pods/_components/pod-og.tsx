import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

import { build, growth, type PodKey } from '@/content/pods';

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Brand colours as literals: the image is drawn by next/og outside the page,
 * where the design tokens (CSS variables) do not exist. They mirror
 * --color-surface-navy, --color-surface-ink, --color-accent,
 * --color-accent-bright and --color-on-dark-muted in globals.css.
 */
const NAVY = '#0a293b';
const INK = '#020f18';
const ACCENT = '#40c1c7';
const ACCENT_BRIGHT = '#10cfd1';
const MUTED = 'rgba(207, 238, 240, 0.6)';

/** The share image for a pod page: mark, eyebrow, headline and the three prices. */
export async function podOgImage(pod: PodKey) {
  const page = pod === 'growth' ? growth : build;
  const fonts = join(process.cwd(), 'src/app/fonts');
  const [bold, book] = await Promise.all([
    readFile(join(fonts, 'Gotham-Bold.otf')),
    readFile(join(fonts, 'Gotham-Book.otf')),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: `linear-gradient(135deg, ${NAVY} 0%, ${INK} 100%)`,
          color: '#ffffff',
          fontFamily: 'Gotham',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="44" height="60" viewBox="0 0 694.72 947.34">
            <rect width="694.72" height="947.34" fill="#0c293a" />
            <path
              fill={ACCENT}
              d="m694.72,347.36l-371.04,599.98h-189.47l299.99-497.36L0,686.82v-371.04L189.47,0h189.47l-244.73,426.3,457.88-244.73c9.4-4.97,15-5.76,23.68,0l78.95,55.26v110.52Z"
            />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontSize: 26, fontWeight: 700 }}>Zare</span>
            <span style={{ fontSize: 17, color: ACCENT, letterSpacing: 3 }}>INNOVATIONS</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 22, color: ACCENT_BRIGHT, letterSpacing: 4, textTransform: 'uppercase' }}>
            {page.eyebrow}
          </span>
          <span style={{ marginTop: 22, fontSize: 64, fontWeight: 700, lineHeight: 1.08, maxWidth: 1000 }}>
            {page.title}
          </span>
          <span style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08, color: ACCENT_BRIGHT }}>
            {page.titleAccent}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 20 }}>
          {page.tiers.map((t) => (
            <div
              key={t.name}
              style={{
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                padding: '18px 22px',
                borderTop: `3px solid ${ACCENT}`,
                background: 'rgba(64, 193, 199, 0.08)',
              }}
            >
              <span style={{ fontSize: 18, color: ACCENT, letterSpacing: 2, textTransform: 'uppercase' }}>
                {t.name}
              </span>
              <span style={{ marginTop: 8, fontSize: 34, fontWeight: 700 }}>{t.price}</span>
              <span style={{ fontSize: 17, color: MUTED }}>{t.period}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Gotham', data: bold, weight: 700, style: 'normal' },
        { name: 'Gotham', data: book, weight: 400, style: 'normal' },
      ],
    },
  );
}
