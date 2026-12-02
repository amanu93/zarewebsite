'use client';

import { panelSurface } from '@/components/content/surface';
import { Eyebrow } from '@/components/typography/eyebrow';
import { Heading } from '@/components/typography/heading';
import { MonoLabel } from '@/components/typography/mono-label';
import { siteName } from '@/constants';
import { SOURCES } from '@/content/scale-challenge';
import { archetype, fmtUsd, insight, rank, type Calc } from '@/lib/scale-challenge/engine';
import { fullyEmbeddedCost, resultCta } from '@/lib/scale-challenge/result-cta';
import { cn } from '@/lib/utils';
import { BTN_PRIMARY, BTN_SECONDARY } from './shared';

function plural(n: number, word: string): string {
  return `${n} ${word}${n > 1 ? 's' : ''}`;
}

/**
 * The result, shown under the builder once all five roles are set: what kind
 * of builder the mix makes you, the next step, the same mission priced four
 * ways, and the hire / outsource / embed rules. It re-renders with the
 * builder, so changing a role above rewrites it in place.
 */
export function Verdict({
  c,
  sc,
  calendlyHref,
  onBlueprint,
}: {
  c: Calc;
  sc: number;
  calendlyHref: string;
  onBlueprint: (ev: React.MouseEvent<HTMLElement>) => void;
}) {
  const [arch, archDesc] = archetype(c);
  const embAll = fullyEmbeddedCost(c);
  const scale = Math.max(c.localAll, c.outAll, embAll, c.spent);

  const mix = [
    c.nLocal ? { src: SOURCES[0], label: plural(c.nLocal, 'in-house hire') } : null,
    c.nOut ? { src: SOURCES[1], label: plural(c.nOut, 'agency package') } : null,
    c.nEmb ? { src: SOURCES[2], label: `${c.nEmb} Zare embedded` } : null,
  ].filter((x): x is { src: (typeof SOURCES)[number]; label: string } => x !== null);

  const bars = [
    { label: 'All in-house', value: c.localAll, color: SOURCES[0].color, strong: false },
    { label: 'All agency', value: c.outAll, color: SOURCES[1].color, strong: false },
    { label: 'All Zare embedded', value: embAll, color: SOURCES[2].color, strong: false },
    { label: 'Your mix', value: c.spent, color: 'var(--color-on-dark-strong)', strong: true },
  ];

  return (
    <div>
      <Eyebrow>Your result</Eyebrow>
      <div className="mt-5 grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_minmax(0,420px)] lg:items-end">
        <div>
          <Heading level={2} size="display-3" className="text-on-dark-strong">
            {arch}
          </Heading>
          <p className="mt-3 max-w-[40em] text-body text-on-dark-muted">{archDesc}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <MonoLabel className="text-[var(--accent-text)]">
              {sc} / 1000 · {rank(sc)}
            </MonoLabel>
            {mix.map((m) => (
              <MonoLabel key={m.src.key} size="caption">
                <span style={{ color: m.src.color }}>{m.label}</span>
              </MonoLabel>
            ))}
          </div>
        </div>

        <div className={cn(panelSurface, 'p-6')}>
          <h3 className="font-display text-heading text-on-dark-strong">{resultCta(c).text}</h3>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={calendlyHref} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
              Book a call
            </a>
            <button type="button" onClick={onBlueprint} className={BTN_SECONDARY}>
              Get my blueprint by email
            </button>
          </div>
        </div>
      </div>

      {/* ── the same mission, four ways ──────────────────────────────── */}
      <div className={cn(panelSurface, 'mt-10 p-6 md:p-8')}>
        <MonoLabel muted>The same mission, four ways</MonoLabel>
        <div className="mt-6 flex flex-col gap-4">
          {bars.map((b) => (
            <div key={b.label}>
              <div className="flex items-baseline justify-between gap-3">
                <span className={cn('text-caption', b.strong ? 'font-semibold text-on-dark-strong' : 'text-on-dark-muted')}>
                  {b.label}
                </span>
                <MonoLabel size="caption" className={b.strong ? 'text-on-dark-strong' : 'text-on-dark-muted'}>
                  {fmtUsd(b.value)}
                </MonoLabel>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden bg-[var(--rule-color)]">
                <div
                  className="h-full transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ width: `${(b.value / scale) * 100}%`, background: b.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <dl className="mt-8 grid gap-6 border-t border-[var(--rule-color)] pt-6 sm:grid-cols-2">
          <div>
            <dt>
              <MonoLabel muted size="caption">Delivery capacity</MonoLabel>
            </dt>
            <dd className="mt-2 flex items-baseline gap-4">
              <MonoLabel size="caption" className="text-[19px] text-on-dark-strong">{c.cap}%</MonoLabel>
              <span className="text-caption text-on-dark-muted">all in-house: {c.localCapFull}%</span>
            </dd>
          </div>
          <div>
            <dt>
              <MonoLabel muted size="caption">Time to full capacity</MonoLabel>
            </dt>
            <dd className="mt-2 flex items-baseline gap-4">
              <MonoLabel size="caption" className="text-[19px] text-on-dark-strong">{c.maxDeploy} days</MonoLabel>
              <span className="text-caption text-on-dark-muted">all in-house: {c.tradMax} days</span>
            </dd>
          </div>
        </dl>

        <p className="mt-6 max-w-[60em] text-body-sm text-on-dark">{insight(c)}</p>
      </div>

      {/* ── the framework, stated plainly ────────────────────────────── */}
      <div className="mt-4 grid gap-4 border border-[var(--rule-color)] p-6 text-caption text-on-dark-muted md:grid-cols-3">
        <p>
          <span className="font-semibold" style={{ color: SOURCES[0].color }}>HIRE</span>{' '}
          when the role belongs permanently inside the organization.
        </p>
        <p>
          <span className="font-semibold" style={{ color: SOURCES[1].color }}>OUTSOURCE</span>{' '}
          when someone else should own a defined outcome.
        </p>
        <p>
          <span className="font-semibold" style={{ color: SOURCES[2].color }}>EMBED</span>{' '}
          when you need more people working inside your existing operation.
        </p>
      </div>

      <MonoLabel as="p" muted size="caption" className="mt-8">
        Figures are illustrative. In-house is the full US cost of an employee; agency rates are an
        average across India, the Philippines, Ukraine and Europe; Zare rates are {siteName}&rsquo;s
        published monthly rates.
      </MonoLabel>
    </div>
  );
}
