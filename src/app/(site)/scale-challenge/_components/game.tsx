'use client';

import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { IconArrowLeft, IconBolt, IconClock, IconPlayerPlay, IconUsers, IconWallet } from '@tabler/icons-react';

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
import { archetype, calc, fmtPrice, fmtUsd, score, type Calc } from '@/lib/scale-challenge/engine';
import { applyEvents, NO_EVENTS, type EventChoices } from '@/lib/scale-challenge/events';
import { cn } from '@/lib/utils';
import { BlueprintModal } from './blueprint-modal';
import { useCalendlyHref, useCountTo, useReducedMotion } from './hooks';
import { EVENT_ICONS, GameIcon, MISSION_ICONS, ROLE_ICONS, SOURCE_ICONS } from './icons';
import { BAD, BTN_PRIMARY, TEXT_LINK, deployColor } from './shared';
import { Verdict } from './verdict';

type Step =
  | { kind: 'mission' }
  | { kind: 'role'; ri: number }
  | { kind: 'event'; ei: number }
  | { kind: 'result' };

/**
 * The order of screens: the mission, then one role per screen, with each
 * event arriving once the number of roles in its `at` has been set, then the
 * result. Every mission has five roles, so the flow has the same shape for
 * all three.
 */
const FLOW: Step[] = (() => {
  const steps: Step[] = [{ kind: 'mission' }];
  const roles = MISSIONS[0].roles.length;
  for (let ri = 0; ri < roles; ri++) {
    steps.push({ kind: 'role', ri });
    EVENTS.forEach((ev, ei) => {
      if (ev.at === ri + 1) steps.push({ kind: 'event', ei });
    });
  }
  steps.push({ kind: 'result' });
  return steps;
})();

/** Screens that count towards "Step n of N": everything between the mission and the result. */
const PLAY_STEPS = FLOW.length - 2;

interface GameState {
  step: number;
  mi: number;
  team: Partial<Record<RoleKey, SourceIndex>>;
  events: EventChoices;
}

type GameAction =
  | { type: 'mission'; mi: number }
  | { type: 'start' }
  | { type: 'pick'; role: RoleKey; si: SourceIndex }
  | { type: 'event'; ei: number; choice: number }
  | { type: 'back' }
  | { type: 'changeTeam' }
  | { type: 'playAgain' };

const INITIAL: GameState = { step: 0, mi: 0, team: {}, events: NO_EVENTS };

function reducer(st: GameState, a: GameAction): GameState {
  switch (a.type) {
    case 'mission':
      // Roles differ per mission, so a new mission starts a new team.
      return a.mi === st.mi ? st : { ...INITIAL, mi: a.mi };
    case 'start':
      return { ...st, step: 1 };
    case 'pick':
      return { ...st, team: { ...st.team, [a.role]: a.si }, step: st.step + 1 };
    case 'event':
      return { ...st, events: st.events.map((c, i) => (i === a.ei ? a.choice : c)), step: st.step + 1 };
    case 'back':
      return { ...st, step: Math.max(0, st.step - 1) };
    case 'changeTeam':
      return { ...st, step: 1 };
    case 'playAgain':
      return { ...INITIAL, mi: st.mi };
  }
}

const SOURCE_INDICES: SourceIndex[] = [0, 1, 2];

/** A selectable card. */
const TILE =
  'relative flex flex-col border p-5 text-left transition-colors duration-200 motion-reduce:transition-none';
const TILE_IDLE = 'border-[var(--rule-color)] hover:border-accent active:bg-accent/[0.07]';
const TILE_ON = 'border-accent bg-accent/[0.07]';

/**
 * The Scale Challenge, one decision per screen: pick a mission, fill its five
 * roles one at a time (each one of three ways), answer two events along the
 * way, and get a result. A strip under the progress bar keeps the running
 * cost and timing in view. Every figure comes from the engine's `calc()`;
 * this file only holds the choices and which screen is showing.
 */
export function ScaleChallengeGame() {
  const [state, dispatch] = useReducer(reducer, INITIAL);
  const reduced = useReducedMotion();
  const calendlyHref = useCalendlyHref();

  const m = MISSIONS[state.mi];
  const { mods, notes } = applyEvents(state.mi, state.team, state.events);
  const c = calc({ mi: state.mi, team: state.team, mods });
  const step = FLOW[state.step];

  // Each screen replaces the last, so move focus (and with it the scroll
  // position and the screen reader) to the new screen's heading. Not on first
  // paint: the page should load at the top like any other.
  const headingRef = useRef<HTMLDivElement>(null);
  const firstPaint = useRef(true);
  useEffect(() => {
    if (firstPaint.current) {
      firstPaint.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [state.step]);

  // The blueprint dialog is view state; the button that opened it gets focus back.
  const [leadOpen, setLeadOpen] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  const openBlueprint = (ev: React.MouseEvent<HTMLElement>) => {
    trigger.current = ev.currentTarget;
    setLeadOpen(true);
  };
  const closeBlueprint = useCallback(() => setLeadOpen(false), []);

  const isResult = step.kind === 'result';
  const sc = isResult ? score(c, mods) : 0;
  const summary = isResult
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
      <section
        data-tone="ink"
        inert={leadOpen}
        className="min-h-[calc(100svh-var(--spacing-header-h))] bg-surface-ink pb-section-mobile pt-10 text-on-dark md:min-h-[calc(100svh-var(--spacing-header-h-md))] md:pb-section-compact md:pt-14"
      >
        <Container className={isResult ? undefined : 'max-w-[1040px]'}>
          {step.kind === 'mission' ? (
            <MissionStep
              mi={state.mi}
              headingRef={headingRef}
              onMission={(mi) => dispatch({ type: 'mission', mi })}
              onStart={() => dispatch({ type: 'start' })}
            />
          ) : null}

          {step.kind === 'role' || step.kind === 'event' ? (
            <>
              <Progress step={state.step} c={c} reduced={reduced} onBack={() => dispatch({ type: 'back' })} />
              {step.kind === 'role' ? (
                <RoleStep
                  role={m.roles[step.ri]}
                  index={step.ri}
                  total={m.roles.length}
                  chosen={state.team[m.roles[step.ri]]}
                  headingRef={headingRef}
                  onPick={(si) => dispatch({ type: 'pick', role: m.roles[step.ri], si })}
                />
              ) : (
                <EventStep
                  ei={step.ei}
                  chosen={state.events[step.ei]}
                  headingRef={headingRef}
                  onChoose={(choice) => dispatch({ type: 'event', ei: step.ei, choice })}
                />
              )}
            </>
          ) : null}

          {isResult ? (
            <Verdict
              c={c}
              sc={sc}
              notes={notes}
              reduced={reduced}
              headingRef={headingRef}
              calendlyHref={calendlyHref}
              onBlueprint={openBlueprint}
              onChangeTeam={() => dispatch({ type: 'changeTeam' })}
              onPlayAgain={() => dispatch({ type: 'playAgain' })}
            />
          ) : null}
        </Container>
      </section>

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

/** Screen 1: what the game is, the three ways to fill a role, and the mission. */
function MissionStep({
  mi,
  headingRef,
  onMission,
  onStart,
}: {
  mi: number;
  headingRef: React.Ref<HTMLDivElement>;
  onMission: (mi: number) => void;
  onStart: () => void;
}) {
  const m = MISSIONS[mi];
  return (
    <>
      <div ref={headingRef} tabIndex={-1} className="focus:outline-none">
        <Eyebrow>{START_PILL}</Eyebrow>
        <Heading level={1} size="display-2" className="mt-5 text-on-dark-strong">
          {START_TITLE.join(' ')}
        </Heading>
      </div>
      <p className="mt-4 max-w-[46em] text-body text-on-dark-muted">{START_BODY}</p>

      <dl className="mt-8 grid gap-x-8 gap-y-4 border-y border-[var(--rule-color)] py-5 sm:grid-cols-3">
        {SOURCES.map((s, i) => (
          <div key={s.key}>
            <dt className="flex items-center gap-2">
              <GameIcon icon={SOURCE_ICONS[s.key]} color={s.color} />
              <MonoLabel size="caption">
                <span style={{ color: s.color }}>{SOURCE_SHORT[i]}</span>
              </MonoLabel>
            </dt>
            <dd className="mt-1 text-caption text-on-dark-muted">{START_TRADEOFFS[i]}</dd>
          </div>
        ))}
      </dl>

      <fieldset className="mt-10">
        <legend>
          <MonoLabel muted>{BUILDER_COPY.missionLabel}</MonoLabel>
        </legend>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {MISSIONS.map((mission, i) => {
            const on = i === mi;
            return (
              <label
                key={mission.name}
                className={cn(
                  TILE,
                  'cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                  on ? TILE_ON : TILE_IDLE,
                )}
              >
                <input
                  type="radio"
                  name="sc-mission"
                  className="sr-only"
                  checked={on}
                  onChange={() => onMission(i)}
                />
                <span className="flex items-center justify-between gap-3">
                  <MonoLabel muted size="caption">
                    Level {mission.glyph} · difficulty {mission.stars}/5
                  </MonoLabel>
                  <GameIcon icon={MISSION_ICONS[mission.icon]} size={22} className="text-accent" />
                </span>
                <span className="mt-2 font-display text-heading text-on-dark-strong">{mission.name}</span>
                <span className="mt-1 text-caption text-on-dark-muted">{mission.desc}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <MonoLabel as="p" size="caption" className="text-on-dark-muted">
          Budget <span className="text-on-dark-strong">{fmtUsd(m.budget)}</span> · Deadline{' '}
          <span className="text-on-dark-strong">{m.days} days</span> · {m.roles.length} roles
        </MonoLabel>
        <button type="button" onClick={onStart} className={cn(BTN_PRIMARY, 'gap-2')}>
          <GameIcon icon={IconPlayerPlay} />
          {BUILDER_COPY.start}
        </button>
      </div>
    </>
  );
}

/** Where you are, a way back, and the running totals. */
function Progress({
  step,
  c,
  reduced,
  onBack,
}: {
  step: number;
  c: Calc;
  reduced: boolean;
  onBack: () => void;
}) {
  const over = c.spent > c.m.budget;
  const spentShown = useCountTo(c.spent, reduced);
  return (
    <div className="mb-10">
      <div className="flex items-center justify-between gap-4">
        <button type="button" onClick={onBack} className={cn(TEXT_LINK, 'gap-1.5')}>
          <GameIcon icon={IconArrowLeft} size={16} />
          {BUILDER_COPY.back}
        </button>
        <MonoLabel muted size="caption">
          {c.m.name} · step {step} of {PLAY_STEPS}
        </MonoLabel>
      </div>
      <div
        className="mt-1 h-1 overflow-hidden bg-[var(--rule-color)]"
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={PLAY_STEPS}
        aria-valuenow={step - 1}
      >
        <div
          className="h-full bg-accent transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${((step - 1) / PLAY_STEPS) * 100}%` }}
        />
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-4">
        <div>
          <dt className="flex items-center gap-1.5 text-on-dark-muted">
            <GameIcon icon={IconWallet} size={16} />
            <MonoLabel muted size="caption">Spent</MonoLabel>
          </dt>
          <dd className="mt-0.5">
            <MonoLabel size="caption" className="text-[17px] text-on-dark-strong">
              <span style={over ? { color: BAD } : undefined}>{fmtUsd(spentShown)}</span>
            </MonoLabel>
            <span className="block text-caption text-on-dark-muted">of {fmtUsd(c.m.budget)}</span>
          </dd>
        </div>
        <div>
          <dt className="flex items-center gap-1.5 text-on-dark-muted">
            <GameIcon icon={IconClock} size={16} />
            <MonoLabel muted size="caption">Team working in</MonoLabel>
          </dt>
          <dd className="mt-0.5">
            <MonoLabel size="caption" className="text-[17px] text-on-dark-strong">
              {c.filled.length ? `${c.maxDeploy} days` : '—'}
            </MonoLabel>
            <span className="block text-caption text-on-dark-muted">deadline {c.effDays} days</span>
          </dd>
        </div>
        <div>
          <dt className="flex items-center gap-1.5 text-on-dark-muted">
            <GameIcon icon={IconUsers} size={16} />
            <MonoLabel muted size="caption">Roles set</MonoLabel>
          </dt>
          <dd className="mt-0.5">
            <MonoLabel size="caption" className="text-[17px] text-on-dark-strong">
              {c.filled.length} / {c.m.roles.length}
            </MonoLabel>
          </dd>
        </div>
      </dl>
    </div>
  );
}

/** One role, three ways. Picking a card moves on. */
function RoleStep({
  role,
  index,
  total,
  chosen,
  headingRef,
  onPick,
}: {
  role: RoleKey;
  index: number;
  total: number;
  chosen: SourceIndex | undefined;
  headingRef: React.Ref<HTMLDivElement>;
  onPick: (si: SourceIndex) => void;
}) {
  return (
    <>
      <div ref={headingRef} tabIndex={-1} className="focus:outline-none">
        <span className="flex items-center gap-2.5">
          <GameIcon icon={ROLE_ICONS[role]} size={22} className="text-accent" />
          <MonoLabel muted>
            Role {index + 1} of {total}
            {LEAD_ROLES.includes(role) ? ' · team lead' : ''}
          </MonoLabel>
        </span>
        <Heading level={1} size="display-3" className="mt-3 text-on-dark-strong">
          Who is your {ROLES[role]}?
        </Heading>
      </div>
      <p className="mt-3 text-body-sm text-on-dark-muted">{BUILDER_COPY.roleHint}</p>

      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {SOURCE_INDICES.map((si) => {
          const t = TALENT[role][si];
          const src = SOURCES[si];
          const on = chosen === si;
          return (
            <button
              key={src.key}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(si)}
              className={cn(TILE, !on && panelSurface, !on && 'hover:border-accent active:bg-accent/[0.07]')}
              style={on ? { borderColor: src.color, background: src.bg } : undefined}
            >
              <span className="flex min-h-6 items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <GameIcon icon={SOURCE_ICONS[src.key]} color={src.color} />
                  <MonoLabel>
                    <span style={{ color: src.color }}>{SOURCE_SHORT[si]}</span>
                  </MonoLabel>
                </span>
                {/* Zare's own option carries Zare's mark; the label already
                    names it, so the logo stays out of the a11y tree. */}
                {src.key === 'emb' ? (
                  <span aria-hidden="true" className="shrink-0 text-on-dark-strong">
                    <ZareLogo className="h-6 w-auto" />
                  </span>
                ) : null}
              </span>
              <span className="mt-1 text-caption text-on-dark-muted">{src.tagline}</span>

              <span className="mt-4 flex items-baseline gap-1.5 md:mt-5">
                <MonoLabel size="caption" className="text-[28px] leading-none text-on-dark-strong">
                  {fmtPrice(t.monthly)}
                </MonoLabel>
                <span className="text-caption text-on-dark-muted">{src.per}</span>
              </span>
              <span className="mt-2 flex items-center gap-1.5" style={{ color: deployColor(t.deploy) }}>
                <GameIcon icon={IconClock} size={16} />
                <MonoLabel size="caption">Working in {t.deploy} days</MonoLabel>
              </span>

              <span className="mt-4 block border-t border-[var(--rule-color)] pt-3 font-display text-body-sm font-semibold text-on-dark-strong md:mt-5 md:pt-4">
                {t.name}
              </span>
              <span className="mt-0.5 hidden text-caption text-on-dark-muted md:block">{src.mgmt}</span>

              {/* Phones get the three stats as one line; the bars need width. */}
              <MonoLabel muted size="caption" className="mt-1 md:hidden">
                Skill {t.skill} · Team fit {t.integ} · Flexibility {t.flex}
              </MonoLabel>
              <span className="mt-4 hidden flex-col gap-2 md:flex">
                {(
                  [
                    ['Skill', t.skill],
                    ['Team fit', t.integ],
                    ['Flexibility', t.flex],
                  ] as const
                ).map(([label, value]) => (
                  <span key={label} className="flex items-center gap-3">
                    <MonoLabel size="caption" muted className="w-[84px] shrink-0">
                      {label}
                    </MonoLabel>
                    <span className="h-1 flex-1 overflow-hidden bg-[var(--rule-color)]">
                      <span className="block h-full" style={{ width: `${value}%`, background: src.color }} />
                    </span>
                    <MonoLabel size="caption" muted className="w-6 shrink-0 text-right">
                      {value}
                    </MonoLabel>
                  </span>
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

/** An event, as its own screen: two responses, and picking one moves on. */
function EventStep({
  ei,
  chosen,
  headingRef,
  onChoose,
}: {
  ei: number;
  chosen: number | null;
  headingRef: React.Ref<HTMLDivElement>;
  onChoose: (choice: number) => void;
}) {
  const ev = EVENTS[ei];
  return (
    <>
      <div ref={headingRef} tabIndex={-1} className="focus:outline-none">
        <span className="flex items-center gap-2 text-[var(--accent-text)]">
          <GameIcon icon={IconBolt} />
          <MonoLabel>{BUILDER_COPY.eventLabel}</MonoLabel>
        </span>
        <Heading level={1} size="display-3" className="mt-3 flex items-center gap-4 text-on-dark-strong">
          <GameIcon icon={EVENT_ICONS[ei]} size={36} className="text-accent" />
          {ev.title}
        </Heading>
      </div>
      <p className="mt-3 max-w-[40em] text-body text-on-dark-muted">{ev.desc}</p>
      <p className="mt-6 text-body-sm text-on-dark-muted">{BUILDER_COPY.eventHint}</p>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {ev.choices.map((ch, i) => (
          <button
            key={ch.label}
            type="button"
            aria-pressed={chosen === i}
            onClick={() => onChoose(i)}
            className={cn(TILE, chosen === i ? TILE_ON : TILE_IDLE)}
          >
            <span className="font-display text-heading text-on-dark-strong">{ch.label}</span>
            <span className="mt-1 text-body-sm text-on-dark-muted">{ch.sub}</span>
          </button>
        ))}
      </div>
    </>
  );
}
