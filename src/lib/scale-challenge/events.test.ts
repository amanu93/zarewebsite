import { describe, it, expect } from 'vitest';

import { EVENTS, MISSIONS, type SourceIndex } from '@/content/scale-challenge';
import { EMPTY_MODS } from './engine';
import { applyEvents, NO_EVENTS } from './events';

const team = (mi: number, si: SourceIndex) =>
  Object.fromEntries(MISSIONS[mi].roles.map((r) => [r, si]));

describe('applyEvents', () => {
  it('changes nothing while both events are off', () => {
    const { mods, notes } = applyEvents(0, team(0, 2), NO_EVENTS);
    expect(mods).toEqual(EMPTY_MODS);
    expect(notes).toEqual(EVENTS.map(() => null));
  });

  it('ignores events until a role is set', () => {
    expect(applyEvents(0, {}, [0, 0]).mods).toEqual(EMPTY_MODS);
  });

  it('prices the burn cut from the team as it stands', () => {
    // Flexible (embedded) team absorbs the full 10%; a local team only 5%.
    expect(applyEvents(0, team(0, 2), [0, null]).mods.costMult).toBeCloseTo(0.9);
    const local = applyEvents(0, team(0, 0), [0, null]).mods;
    expect(local.costMult).toBeCloseTo(0.95);
    expect(local.capDelta).toBe(-6);
  });

  it('stacks both events', () => {
    // Burn cut absorbed (x0.9), then overtime to hold the deadline (x1.08).
    const { mods, notes } = applyEvents(0, team(0, 2), [0, 1]);
    expect(mods.costMult).toBeCloseTo(0.9 * 1.08);
    expect(mods.deadlineCut).toBe(15);
    expect(mods.evPts).toBe(55 + 30);
    expect(notes.every((n) => typeof n === 'string')).toBe(true);
  });
});
