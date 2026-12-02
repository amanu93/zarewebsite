'use client';

import { MonoLabel } from '@/components/typography/mono-label';
import { highlightSurface } from '@/components/content/surface';
import { BUILDER_COPY, TALENT } from '@/content/scale-challenge';
import { fmtUsd, rank, type Calc } from '@/lib/scale-challenge/engine';
import { cn } from '@/lib/utils';
import { useCountTo } from './hooks';
import { BAD, BTN_PRIMARY, BTN_SECONDARY, OK, TEXT_LINK, WARN } from './shared';

/** 2π · 30, the score ring's circumference. */
const RING = 188.5;

/**
 * The headline saving. Never a dead "$0" once a role is set: a mix that beats
 * hiring in-house shows what it saved; one that does not shows what the same
 * roles on Zare would save instead.
 */
function savingLine(c: Calc): { label: string; value: number; color: string | undefined } | null {
  if (!c.filled.length) return null;
  const saved = c.localSame - c.spent;
  if (saved >= 50) return { label: 'Saved vs hiring in-house', value: saved, color: OK };
  const embeddedSame = c.filled.reduce((a, p) => a + TALENT[p.role][2].monthly, 0) * c.months;
  const zare = c.spent - embeddedSame;
  if (zare >= 50) return { label: 'Zare would save you', value: zare, color: 'var(--accent-text)' };
  return null;
}

/**
 * The live read-out: cost against budget, time, capacity, the saving, and the
 * score once the team is complete. Sits beside the role rows on desktop and
 * after them on phones (where StickyBar keeps the cost in view).
 */
export function Summary({
  c,
  sc,
  reduced,
  calendlyHref,
  onBlueprint,
  onReset,
}: {
  c: Calc;
  /** The scale score, or null until all five roles are set. */
  sc: number | null;
  reduced: boolean;
  calendlyHref: string;
  onBlueprint: (ev: React.MouseEvent<HTMLElement>) => void;
  onReset: () => void;
}) {
  const total = c.m.roles.length;
  const n = c.filled.length;
  const complete = n === total;
  const over = c.spent > c.m.budget;
  const spentShown = useCountTo(c.spent, reduced);
  const saving = savingLine(c);
  const savingShown = useCountTo(saving?.value ?? 0, reduced);
  const scoreShown = useCountTo(sc ?? 0, reduced);

  const mgmt = !n
    ? null
    : c.hasLead
      ? { text: 'Covered', sub: 'an internal lead directs the team', color: OK }
      : c.nOut >= n
        ? { text: 'Vendor-owned', sub: 'agencies own execution', color: undefined }
        : { text: 'Stretched', sub: 'no internal lead for client-managed roles', color: WARN };

  return (
    <aside aria-labelledby="sc-summary-title" className={cn(highlightSurface, 'p-6')}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="sc-summary-title">
          <MonoLabel className="text-on-dark-strong">{BUILDER_COPY.summaryHeading}</MonoLabel>
        </h2>
        <MonoLabel muted size="caption">
          {n}/{total} roles
        </MonoLabel>
      </div>

      {/* Polite, not assertive: the numbers change on every click and should
          be announced after the control that changed them, not over it. */}
      <div aria-live="polite">
        <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
          <MonoLabel size="caption" className="text-[34px] leading-none text-on-dark-strong">
            <span style={over ? { color: BAD } : undefined}>{fmtUsd(spentShown)}</span>
          </MonoLabel>
          <span className="text-caption text-on-dark-muted">of {fmtUsd(c.m.budget)} budget</span>
        </p>
        <div className="mt-3 h-1.5 overflow-hidden bg-[var(--rule-color)]">
          <div
            className="h-full transition-[width] duration-300 motion-reduce:transition-none"
            style={{
              width: `${Math.min(100, (c.spent / c.m.budget) * 100)}%`,
              background: over ? BAD : 'var(--color-accent)',
            }}
          />
        </div>
        <p className="mt-2 text-caption" style={{ color: over ? BAD : undefined }}>
          {!n
            ? 'Nothing spent yet.'
            : over
              ? `${fmtUsd(c.spent - c.m.budget)} over budget`
              : `${fmtUsd(c.m.budget - c.spent)} under budget`}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[var(--rule-color)] pt-5">
          <div>
            <dt>
              <MonoLabel muted size="caption">Full team working in</MonoLabel>
            </dt>
            <dd className="mt-1">
              <MonoLabel size="caption" className="text-[19px] text-on-dark-strong">
                {n ? `${c.maxDeploy} days` : '—'}
              </MonoLabel>
              <span className="block text-caption text-on-dark-muted">deadline {c.effDays} days</span>
            </dd>
          </div>
          <div>
            <dt>
              <MonoLabel muted size="caption">Delivery capacity</MonoLabel>
            </dt>
            <dd className="mt-1">
              <MonoLabel size="caption" className="text-[19px] text-on-dark-strong">
                {n ? `${c.cap}%` : '—'}
              </MonoLabel>
              <span className="block text-caption text-on-dark-muted">
                {c.synergy ? 'team synergy bonus active' : 'skill and team fit'}
              </span>
            </dd>
          </div>
          <div className="col-span-2">
            <dt>
              <MonoLabel muted size="caption">Management load</MonoLabel>
            </dt>
            <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <MonoLabel size="caption" className="text-[15px] text-on-dark-strong">
                <span style={mgmt?.color ? { color: mgmt.color } : undefined}>{mgmt?.text ?? '—'}</span>
              </MonoLabel>
              {mgmt ? <span className="text-caption text-on-dark-muted">{mgmt.sub}</span> : null}
            </dd>
          </div>
        </dl>

        <div className="mt-5 border-t border-[var(--rule-color)] pt-5">
          <MonoLabel muted size="caption" className="block">
            {saving?.label ?? 'Saved vs hiring in-house'}
          </MonoLabel>
          <MonoLabel as="p" size="caption" className="mt-1 text-[24px] text-on-dark-strong">
            <span style={saving?.color ? { color: saving.color } : undefined}>
              {saving ? fmtUsd(savingShown) : '—'}
            </span>
          </MonoLabel>
        </div>

        <div className="mt-5 flex items-center gap-4 border-t border-[var(--rule-color)] pt-5">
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
                strokeDashoffset={RING * (1 - (sc == null ? 0 : scoreShown / 1000))}
              />
            </svg>
            <MonoLabel
              size="caption"
              className="absolute inset-0 grid place-items-center text-[17px] text-on-dark-strong"
            >
              {sc == null ? '—' : Math.round(scoreShown)}
            </MonoLabel>
          </span>
          <span className="min-w-0">
            <MonoLabel muted size="caption" className="block">
              Scale score / 1000
            </MonoLabel>
            {sc == null ? (
              <span className="mt-1 block text-caption text-on-dark-muted">{BUILDER_COPY.resultPending}</span>
            ) : (
              <MonoLabel className="mt-1 block text-[var(--accent-text)]">Rank · {rank(sc)}</MonoLabel>
            )}
          </span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {complete ? (
          <>
            <a href={calendlyHref} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
              Book a call
            </a>
            <button type="button" onClick={onBlueprint} className={BTN_SECONDARY}>
              Get my blueprint by email
            </button>
            <div className="flex flex-wrap items-center justify-between gap-x-4">
              <a href="#sc-result" className={TEXT_LINK}>
                {BUILDER_COPY.resultReady} ↓
              </a>
              <button type="button" onClick={onReset} className={TEXT_LINK}>
                {BUILDER_COPY.reset}
              </button>
            </div>
          </>
        ) : n > 0 ? (
          <button type="button" onClick={onReset} className={cn(TEXT_LINK, 'self-start')}>
            {BUILDER_COPY.reset}
          </button>
        ) : null}
      </div>
    </aside>
  );
}

/**
 * Phones only: the cost stays in view while the rows scroll. A sibling of the
 * rows, so it releases at the end of the builder instead of covering the
 * footer.
 */
export function StickyBar({ c, reduced }: { c: Calc; reduced: boolean }) {
  const over = c.spent > c.m.budget;
  const spentShown = useCountTo(c.spent, reduced);
  return (
    <div
      aria-hidden="true"
      className="sticky bottom-0 z-20 -mx-gutter-mobile mt-8 flex items-center justify-between gap-3 border-t border-[var(--rule-color)] bg-surface-deep px-gutter-mobile py-3 lg:hidden"
    >
      <span className="min-w-0">
        <MonoLabel size="caption" className="text-[17px] text-on-dark-strong">
          <span style={over ? { color: BAD } : undefined}>{fmtUsd(spentShown)}</span>
        </MonoLabel>
        <span className="ml-2 text-caption text-on-dark-muted">of {fmtUsd(c.m.budget)}</span>
      </span>
      <MonoLabel muted size="caption" className="shrink-0">
        {c.filled.length ? `${c.maxDeploy} days · ` : ''}
        {c.filled.length}/{c.m.roles.length} roles
      </MonoLabel>
    </div>
  );
}
