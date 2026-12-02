'use client';

import { useCallback, useReducer, useRef, useState } from 'react';

import { ZareLogo } from '@/components/layout/logo';
import { Container } from '@/components/layout/container';
import { panelSurface } from '@/components/content/surface';
import { Eyebrow } from '@/components/typography/eyebrow';
import { Heading } from '@/components/typography/heading';
import { MonoLabel } from '@/components/typography/mono-label';
import {
  BUILDER_COPY, EVENTS, LEAD_ROLES, MISSIONS, ROLES, SOURCES, SOURCE_SHORT, TALENT,
  START_BODY, START_PILL, START_TITLE, START_TRADEOFFS,
  type RoleKey, type SourceIndex,
} from '@/content/scale-challenge';
import { archetype, calc, fmtPrice, fmtUsd, score } from '@/lib/scale-challenge/engine';
import { applyEvents, NO_EVENTS, type EventChoices } from '@/lib/scale-challenge/events';
import { cn } from '@/lib/utils';
import { BlueprintModal } from './blueprint-modal';
import { useCalendlyHref, useReducedMotion } from './hooks';
import { deployColor } from './shared';
import { StickyBar, Summary } from './summary';
import { Verdict } from './verdict';

interface BuilderState {
  mi: number;
  team: Partial<Record<RoleKey, SourceIndex>>;
  events: EventChoices;
}

type BuilderAction =
  | { type: 'mission'; mi: number }
  | { type: 'pick'; role: RoleKey; si: SourceIndex }
  | { type: 'event'; ei: number; choice: number | null }
  | { type: 'reset' };

const INITIAL: BuilderState = { mi: 0, team: {}, events: NO_EVENTS };

function reducer(st: BuilderState, a: BuilderAction): BuilderState {
  switch (a.type) {
    case 'mission':
      // Roles differ per mission, so a new mission starts a new team.
      return a.mi === st.mi ? st : { ...INITIAL, mi: a.mi };
    case 'pick':
      return { ...st, team: { ...st.team, [a.role]: a.si } };
    case 'event':
      return { ...st, events: st.events.map((c, i) => (i === a.ei ? a.choice : c)) };
    case 'reset':
      return { ...INITIAL, mi: st.mi };
  }
}

const SOURCE_INDICES: SourceIndex[] = [0, 1, 2];

/** A selectable tile: a real radio or tab underneath, so the keyboard works. */
const TILE =
  'relative flex cursor-pointer flex-col border p-4 text-left transition-colors duration-200 ' +
  'motion-reduce:transition-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ' +
  'has-[:focus-visible]:outline-accent';

/**
 * The Scale Challenge as one screen: pick a mission, set each of its five
 * roles one of three ways, and watch cost, time, capacity and score move as
 * you do. Two event switches pressure-test the mix. The result and the next
 * step sit underneath and rewrite themselves as the team changes.
 *
 * Every figure comes from the engine's `calc()`; this file only holds the
 * choices.
 */
export function ScaleChallengeGame() {
  const [state, dispatch] = useReducer(reducer, INITIAL);
  const reduced = useReducedMotion();
  const calendlyHref = useCalendlyHref();

  const m = MISSIONS[state.mi];
  const { mods, notes } = applyEvents(state.mi, state.team, state.events);
  const c = calc({ mi: state.mi, team: state.team, mods });
  const complete = c.filled.length === m.roles.length;
  const sc = complete ? score(c, mods) : null;

  // The blueprint dialog is view state. Two buttons can open it, so the one
  // that was pressed is remembered and gets focus back.
  const [leadOpen, setLeadOpen] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  const openBlueprint = (ev: React.MouseEvent<HTMLElement>) => {
    trigger.current = ev.currentTarget;
    setLeadOpen(true);
  };
  const closeBlueprint = useCallback(() => setLeadOpen(false), []);

  const summary = complete
    ? [
        `Mission: ${m.name} · Score ${sc}/1000 · ${archetype(c)[0]}`,
        `Mix: ${c.nLocal} local / ${c.nOut} outsourced / ${c.nEmb} embedded`,
        `Roles:\n${m.roles
          .map((k, i) => `${ROLES[k]} → ${c.picked[i] ? SOURCES[c.picked[i]!.si].label : 'unfilled'}`)
          .join('\n')}`,
        `Team cost: ${fmtUsd(c.spent)} vs fully local ${fmtUsd(c.localAll)} (saved ${fmtUsd(Math.max(0, c.localAll - c.spent))})`,
      ].join('\n')
    : '';

  return (
    <>
      <div inert={leadOpen}>
        {/* ── intro, mission, builder ─────────────────────────────────── */}
        <section data-tone="ink" className="bg-surface-ink pb-section-mobile pt-12 text-on-dark md:pb-section-compact md:pt-16">
          <Container>
            <Eyebrow>{START_PILL}</Eyebrow>
            <Heading level={1} size="display-2" className="mt-5 text-on-dark-strong">
              {START_TITLE.join(' ')}
            </Heading>
            <p className="mt-4 max-w-[46em] text-body text-on-dark-muted">{START_BODY}</p>

            {/* The three ways to fill a role, once, so the switches below
                need no explaining. */}
            <dl className="mt-8 grid gap-x-8 gap-y-4 border-y border-[var(--rule-color)] py-5 sm:grid-cols-3">
              {SOURCES.map((s, i) => (
                <div key={s.key}>
                  <dt className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-2 w-2 shrink-0" style={{ background: s.color }} />
                    <MonoLabel size="caption">
                      <span style={{ color: s.color }}>{SOURCE_SHORT[i]}</span>
                    </MonoLabel>
                  </dt>
                  <dd className="mt-1 text-caption text-on-dark-muted">{START_TRADEOFFS[i]}</dd>
                </div>
              ))}
            </dl>

            {/* ── mission ─────────────────────────────────────────────── */}
            <fieldset className="mt-10">
              <legend>
                <MonoLabel muted>{BUILDER_COPY.missionLabel}</MonoLabel>
              </legend>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                {MISSIONS.map((mission, i) => {
                  const on = i === state.mi;
                  return (
                    <label
                      key={mission.name}
                      className={cn(
                        TILE,
                        on ? 'border-accent bg-accent/[0.07]' : 'border-[var(--rule-color)] hover:border-accent',
                      )}
                    >
                      <input
                        type="radio"
                        name="sc-mission"
                        className="sr-only"
                        checked={on}
                        onChange={() => dispatch({ type: 'mission', mi: i })}
                      />
                      <MonoLabel muted size="caption">
                        Level {mission.glyph} · difficulty {mission.stars}/5
                      </MonoLabel>
                      <span className="mt-1 font-display text-heading text-on-dark-strong">{mission.name}</span>
                      <span className="mt-1 text-caption text-on-dark-muted">{mission.desc}</span>
                    </label>
                  );
                })}
              </div>
              <MonoLabel as="p" size="caption" className="mt-3 text-on-dark-muted">
                Budget <span className="text-on-dark-strong">{fmtUsd(m.budget)}</span> · Deadline{' '}
                <span className="text-on-dark-strong">{m.days} days</span> · Goal{' '}
                <span className="text-on-dark-strong">{m.goal}</span>
              </MonoLabel>
            </fieldset>

            {/* ── builder: rows and events on the left, read-out on the right ── */}
            <div className="mt-12 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
              <div>
                <Heading level={2} size="heading" className="text-on-dark-strong">
                  {BUILDER_COPY.teamHeading}
                </Heading>
                <p className="mt-2 text-body-sm text-on-dark-muted">{BUILDER_COPY.teamHint}</p>

                <div className="mt-6 flex flex-col gap-6">
                  {m.roles.map((k) => (
                    <RoleRow
                      key={`${state.mi}-${k}`}
                      role={k}
                      chosen={state.team[k]}
                      onPick={(si) => dispatch({ type: 'pick', role: k, si })}
                    />
                  ))}
                </div>

                {/* ── events ──────────────────────────────────────────── */}
                <div className="mt-12">
                  <Heading level={2} size="heading" className="text-on-dark-strong">
                    {BUILDER_COPY.eventsHeading}
                  </Heading>
                  <p className="mt-2 text-body-sm text-on-dark-muted">
                    {c.filled.length ? BUILDER_COPY.eventsHint : BUILDER_COPY.eventsLocked}
                  </p>
                  <div className="mt-6 flex flex-col gap-6">
                    {EVENTS.map((ev, ei) => (
                      <fieldset key={ev.title} disabled={!c.filled.length} className="disabled:opacity-50">
                        <legend className="font-display text-body-sm font-semibold text-on-dark-strong">
                          {ev.title}
                        </legend>
                        <p className="mt-1 text-caption text-on-dark-muted">{ev.desc}</p>
                        <div className="mt-3 grid gap-2 sm:grid-cols-3">
                          {[null, 0, 1].map((choice) => {
                            const on = state.events[ei] === choice;
                            const ch = choice == null ? null : ev.choices[choice];
                            return (
                              <label
                                key={String(choice)}
                                className={cn(
                                  TILE,
                                  'min-h-11 justify-center px-4 py-3',
                                  on ? 'border-accent bg-accent/[0.07]' : 'border-[var(--rule-color)] hover:border-accent',
                                )}
                              >
                                <input
                                  type="radio"
                                  name={`sc-event-${ei}`}
                                  className="sr-only"
                                  checked={on}
                                  onChange={() => dispatch({ type: 'event', ei, choice })}
                                />
                                <span className="text-caption font-semibold text-on-dark-strong">
                                  {ch ? ch.label : BUILDER_COPY.eventOff}
                                </span>
                                {ch ? <span className="mt-0.5 text-caption text-on-dark-muted">{ch.sub}</span> : null}
                              </label>
                            );
                          })}
                        </div>
                        <MonoLabel as="p" size="caption" className="mt-2 min-h-5 text-[var(--accent-text)]">
                          <span aria-live="polite">{notes[ei] ?? ''}</span>
                        </MonoLabel>
                      </fieldset>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:sticky lg:top-[calc(var(--spacing-header-h-md)+16px)]">
                <Summary
                  c={c}
                  sc={sc}
                  reduced={reduced}
                  calendlyHref={calendlyHref}
                  onBlueprint={openBlueprint}
                  onReset={() => dispatch({ type: 'reset' })}
                />
              </div>

            </div>

            {/* Last child of the container, not of the grid: a grid item can
                only stick inside its own cell. */}
            <StickyBar c={c} reduced={reduced} />
          </Container>
        </section>

        {/* ── result ──────────────────────────────────────────────────── */}
        {complete && sc != null ? (
          <section
            id="sc-result"
            data-tone="deep"
            className="bg-surface-deep py-section-mobile text-on-dark md:py-section-compact"
          >
            <Container>
              <Verdict c={c} sc={sc} calendlyHref={calendlyHref} onBlueprint={openBlueprint} />
            </Container>
          </section>
        ) : null}
      </div>

      <BlueprintModal
        open={leadOpen}
        onClose={closeBlueprint}
        summary={summary}
        calendlyHref={calendlyHref}
        trigger={trigger}
      />
    </>
  );
}

/** One role, three ways. A radio group, so arrow keys move between options. */
function RoleRow({
  role,
  chosen,
  onPick,
}: {
  role: RoleKey;
  chosen: SourceIndex | undefined;
  onPick: (si: SourceIndex) => void;
}) {
  return (
    <fieldset>
      <legend className="flex items-center gap-3">
        <span className="font-display text-body-sm font-semibold text-on-dark-strong">{ROLES[role]}</span>
        {LEAD_ROLES.includes(role) ? (
          <MonoLabel size="caption" className="border border-[var(--rule-color)] px-1.5 py-0.5 text-[10px] text-[var(--accent-text)]">
            LEAD
          </MonoLabel>
        ) : null}
      </legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {SOURCE_INDICES.map((si) => {
          const t = TALENT[role][si];
          const src = SOURCES[si];
          const on = chosen === si;
          return (
            <label
              key={src.key}
              className={cn(TILE, !on && panelSurface, !on && 'hover:border-accent')}
              style={on ? { borderColor: src.color, background: src.bg } : undefined}
            >
              <input
                type="radio"
                name={`sc-role-${role}`}
                className="sr-only"
                checked={on}
                onChange={() => onPick(si)}
              />
              <span className="flex items-center justify-between gap-2">
                <MonoLabel size="caption">
                  <span style={{ color: src.color }}>{SOURCE_SHORT[si]}</span>
                </MonoLabel>
                {/* Zare's own option carries Zare's mark; the label already
                    names it, so the logo stays out of the a11y tree. */}
                {src.key === 'emb' ? (
                  <span aria-hidden="true" className="shrink-0 text-on-dark-strong">
                    <ZareLogo className="h-5 w-auto" />
                  </span>
                ) : null}
              </span>
              {/* Price and start time share a line on phones, where three
                  options stack per role; the name and stats wait for width. */}
              <span className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 sm:flex-col sm:justify-start">
                <span className="flex items-baseline gap-1.5">
                  <MonoLabel size="caption" className="text-[20px] text-on-dark-strong">
                    {fmtPrice(t.monthly)}
                  </MonoLabel>
                  <span className="text-caption text-on-dark-muted">/mo</span>
                </span>
                <MonoLabel size="caption">
                  <span style={{ color: deployColor(t.deploy) }}>Working in {t.deploy} days</span>
                </MonoLabel>
              </span>
              <span className="mt-2 hidden truncate text-caption text-on-dark-muted sm:block">{t.name}</span>
              <MonoLabel muted size="caption" className="mt-1 hidden text-[11px] sm:block">
                Skill {t.skill} · Fit {t.integ} · Flex {t.flex}
              </MonoLabel>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
