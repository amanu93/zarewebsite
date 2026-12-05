'use client';

import Link from 'next/link';
import { IconArrowRight, IconCalendarEvent, IconClock, IconMail, IconPigMoney, IconRefresh, IconUsers, IconWallet } from '@tabler/icons-react';

import { highlightSurface, panelSurface } from '@/components/content/surface';
import { Eyebrow } from '@/components/typography/eyebrow';
import { Heading } from '@/components/typography/heading';
import { MonoLabel } from '@/components/typography/mono-label';
import { siteName } from '@/constants';
import { BUILDER_COPY, EVENTS, RESULT_POD_LINK, SOURCES } from '@/content/scale-challenge';
import { archetype, fmtUsd, insight, rank, type Calc } from '@/lib/scale-challenge/engine';
import { fullyEmbeddedCost, resultCta } from '@/lib/scale-challenge/result-cta';
import { cn } from '@/lib/utils';
import { useCountTo } from './hooks';
import { GameIcon, SOURCE_ICONS } from './icons';
import { BAD, BTN_PRIMARY, BTN_SECONDARY, OK, TEXT_LINK } from './shared';

/** 2π · 30, the score ring's circumference. */
const RING = 188.5;

function plural(n: number, word: string): string {
  return `${n} ${word}${n > 1 ? 's' : ''}`;
}

/**
 * The headline saving. Never a dead "$0": a mix that beats hiring in-house
 * shows what it saved; one that does not shows what the same team on Zare
 * would save instead.
 */
function savingLine(c: Calc, embAll: number): { label: string; value: number; color: string } {
  const saved = c.localAll - c.spent;
  if (saved >= 50) return { label: 'Saved vs hiring in-house', value: saved, color: OK };
  return { label: 'Zare would save you', value: Math.max(0, c.spent - embAll), color: 'var(--accent-text)' };
}

/**
 * The result: what kind of builder the mix makes you, the headline numbers,
 * the next step, the same mission priced four ways, and the hire / outsource
 * / embed rules.
 */
export function Verdict({
  c,
  sc,
  notes,
  reduced,
  headingRef,
  calendlyHref,
  onBlueprint,
  onChangeTeam,
  onPlayAgain,
}: {
  c: Calc;
  sc: number;
  /** What each event did to this team, in order. */
  notes: (string | null)[];
  reduced: boolean;
  headingRef: React.Ref<HTMLDivElement>;
  calendlyHref: string;
  onBlueprint: (ev: React.MouseEvent<HTMLElement>) => void;
  onChangeTeam: () => void;
  onPlayAgain: () => void;
}) {
  const [arch, archDesc] = archetype(c);
  const embAll = fullyEmbeddedCost(c);
  const scale = Math.max(c.localAll, c.outAll, embAll, c.spent);
  const over = c.spent > c.m.budget;
  const saving = savingLine(c, embAll);
  // One reveal for the page's three headline numbers; they start from zero
  // because the result step mounts fresh.
  const scoreShown = useCountTo(sc, reduced, 0);
  const savingShown = useCountTo(saving.value, reduced, 0);
  const spentShown = useCountTo(c.spent, reduced, 0);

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
      <div ref={headingRef} tabIndex={-1} style={{ outline: 'none' }}>
        <Eyebrow>{over ? 'Mission complete, over budget' : 'Mission accomplished'}</Eyebrow>
        <Heading level={1} size="display-3" className="mt-5 text-on-dark-strong">
          {arch}
        </Heading>
      </div>
      <p className="mt-3 max-w-[40em] text-body text-on-dark-muted">{archDesc}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        {mix.map((m) => (
          <span key={m.src.key} className="flex items-center gap-1.5" style={{ color: m.src.color }}>
            <GameIcon icon={SOURCE_ICONS[m.src.key]} size={16} />
            <MonoLabel size="caption">{m.label}</MonoLabel>
          </span>
        ))}
      </div>

      {/* ── headline numbers ─────────────────────────────────────────── */}
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className={cn(highlightSurface, 'p-5')}>
          <span className="flex items-center gap-2 text-on-dark-muted">
            <GameIcon icon={IconPigMoney} />
            <MonoLabel muted size="caption">{saving.label}</MonoLabel>
          </span>
          <MonoLabel as="p" size="caption" className="mt-2 text-[26px] leading-none">
            <span style={{ color: saving.color }}>{fmtUsd(savingShown)}</span>
          </MonoLabel>
        </div>
        <div className={cn(panelSurface, 'p-5')}>
          <span className="flex items-center gap-2 text-on-dark-muted">
            <GameIcon icon={IconWallet} />
            <MonoLabel muted size="caption">Your team cost</MonoLabel>
          </span>
          <MonoLabel as="p" size="caption" className="mt-2 text-[26px] leading-none text-on-dark-strong">
            <span style={over ? { color: BAD } : undefined}>{fmtUsd(spentShown)}</span>
          </MonoLabel>
          <span className="mt-2 block text-caption text-on-dark-muted">
            {over
              ? `${fmtUsd(c.spent - c.m.budget)} over the ${fmtUsd(c.m.budget)} budget`
              : `${fmtUsd(c.m.budget - c.spent)} under the ${fmtUsd(c.m.budget)} budget`}
          </span>
        </div>
        <div className={cn(panelSurface, 'p-5')}>
          <span className="flex items-center gap-2 text-on-dark-muted">
            <GameIcon icon={IconClock} />
            <MonoLabel muted size="caption">Full team working in</MonoLabel>
          </span>
          <MonoLabel as="p" size="caption" className="mt-2 text-[26px] leading-none text-on-dark-strong">
            {c.maxDeploy} days
          </MonoLabel>
          <span className="mt-2 block text-caption text-on-dark-muted">all in-house: {c.tradMax} days</span>
        </div>
        <div className={cn(panelSurface, 'flex items-center gap-4 p-5')}>
          <span className="relative block h-[72px] w-[72px] shrink-0">
            <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true" className="-rotate-90">
              <circle cx="36" cy="36" r="30" fill="none" stroke="var(--rule-color)" strokeWidth="5" />
              <circle
                cx="36"
                cy="36"
                r="30"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={RING}
                strokeDashoffset={RING * (1 - scoreShown / 1000)}
              />
            </svg>
            <MonoLabel size="caption" className="absolute inset-0 grid place-items-center text-[17px] text-on-dark-strong">
              {Math.round(scoreShown)}
            </MonoLabel>
          </span>
          <span className="min-w-0">
            <MonoLabel muted size="caption" className="block">Scale score / 1000</MonoLabel>
            <MonoLabel className="mt-1 block text-[var(--accent-text)]">Rank · {rank(sc)}</MonoLabel>
          </span>
        </div>
      </div>

      {/* ── the next step ────────────────────────────────────────────── */}
      <div className={cn(panelSurface, 'mt-4 flex flex-col items-center px-6 pb-4 pt-6 text-center md:px-8 md:pt-8')}>
        <h2 className="max-w-[34em] font-display text-heading text-on-dark-strong">{resultCta(c).text}</h2>
        <div className="mt-5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
          <a href={calendlyHref} target="_blank" rel="noopener noreferrer" className={cn(BTN_PRIMARY, 'gap-2')}>
            <GameIcon icon={IconCalendarEvent} />
            Book a call
          </a>
          <button type="button" onClick={onBlueprint} className={cn(BTN_SECONDARY, 'gap-2')}>
            <GameIcon icon={IconMail} />
            Get my blueprint by email
          </button>
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-x-6">
          <button type="button" onClick={onChangeTeam} className={cn(TEXT_LINK, 'gap-1.5')}>
            <GameIcon icon={IconUsers} size={16} />
            {BUILDER_COPY.changeTeam}
          </button>
          <button type="button" onClick={onPlayAgain} className={cn(TEXT_LINK, 'gap-1.5')}>
            <GameIcon icon={IconRefresh} size={16} />
            {BUILDER_COPY.playAgain}
          </button>
          {RESULT_POD_LINK[c.m.name] ? (
            <Link href={RESULT_POD_LINK[c.m.name].href} className={cn(TEXT_LINK, 'gap-1.5')}>
              <GameIcon icon={IconArrowRight} size={16} />
              {RESULT_POD_LINK[c.m.name].label}
            </Link>
          ) : null}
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
                <div className="h-full" style={{ width: `${(b.value / scale) * 100}%`, background: b.color }} />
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
              <MonoLabel muted size="caption">What the events did</MonoLabel>
            </dt>
            <dd className="mt-2 flex flex-col gap-1">
              {EVENTS.map((ev, i) => (
                <span key={ev.title} className="text-caption text-on-dark-muted">
                  <span className="text-on-dark">{ev.title}:</span> {notes[i] ?? 'not answered'}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <p className="mt-6 max-w-[60em] text-body-sm text-on-dark">{insight(c)}</p>
      </div>

      {/* ── the framework, stated plainly ────────────────────────────── */}
      <div className="mt-4 grid gap-4 border border-[var(--rule-color)] p-6 text-caption text-on-dark-muted md:grid-cols-3">
        <p>
          <GameIcon icon={SOURCE_ICONS.local} color={SOURCES[0].color} className="mb-2 block" />
          <span className="font-semibold" style={{ color: SOURCES[0].color }}>HIRE</span>{' '}
          when the role belongs permanently inside the organization.
        </p>
        <p>
          <GameIcon icon={SOURCE_ICONS.out} color={SOURCES[1].color} className="mb-2 block" />
          <span className="font-semibold" style={{ color: SOURCES[1].color }}>OUTSOURCE</span>{' '}
          when someone else should own a defined outcome.
        </p>
        <p>
          <GameIcon icon={SOURCE_ICONS.emb} color={SOURCES[2].color} className="mb-2 block" />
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
