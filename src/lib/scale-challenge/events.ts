/**
 * The Scale Challenge: applying the player's event responses.
 *
 * The player answers each event at its step in the flow, but can go back and
 * change the team afterwards, so an event's effect is worked out from the
 * team as it stands rather than frozen at the moment it was answered. The
 * effects themselves are the game's own (EVENTS in content/scale-challenge).
 */
import { EVENTS, type RoleKey, type SourceIndex } from '@/content/scale-challenge';
import { calc, EMPTY_MODS, type Mods } from './engine';

/** Per event: the index of the chosen response, or null while it is unanswered. */
export type EventChoices = (number | null)[];

export const NO_EVENTS: EventChoices = EVENTS.map(() => null);

export function applyEvents(
  mi: number,
  team: Partial<Record<RoleKey, SourceIndex>>,
  choices: EventChoices,
): { mods: Mods; notes: (string | null)[] } {
  // Flexibility and ramp-up are averages over the people picked; no modifier
  // changes them, so one unmodified pass is enough to price every event.
  const base = calc({ mi, team, mods: { ...EMPTY_MODS } });
  const mods: Mods = { ...EMPTY_MODS };
  const notes = EVENTS.map((ev, ei) => {
    const choice = choices[ei];
    if (choice == null || !ev.choices[choice] || base.filled.length === 0) return null;
    const fx = ev.choices[choice].fx({ avgFlex: base.avgFlex, avgDeploy: base.avgDeploy });
    if (fx.costMult) mods.costMult *= fx.costMult;
    if (fx.capDelta) mods.capDelta += fx.capDelta;
    if (fx.evPts) mods.evPts += fx.evPts;
    if (fx.deadlineCut) mods.deadlineCut += fx.deadlineCut;
    return fx.toast;
  });
  return { mods, notes };
}
