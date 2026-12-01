import { describe, it, expect } from 'vitest';

import {
  EVENTS, MISSIONS, RESULT_CTA_COPY, RESULT_CTA_FALLBACK, RESULT_CTA_MISSION_ASK,
  type ResultCtaKey, type SourceIndex,
} from '@/content/scale-challenge';
import { calc, EMPTY_MODS, fmtUsd, type Calc, type Mods } from './engine';
import { fullyEmbeddedCost, resultCta } from './result-cta';

/** A finished game: mission `mi`, one sourcing option per role, in role order. */
function game(mi: number, picks: SourceIndex[], mods: Partial<Mods> = {}): Calc {
  const roles = MISSIONS[mi].roles;
  return calc({
    mi,
    team: Object.fromEntries(roles.map((r, i) => [r, picks[i]])),
    mods: { ...EMPTY_MODS, ...mods },
  });
}

const L: SourceIndex = 0;
const O: SourceIndex = 1;
const E: SourceIndex = 2;

/** The SaaS mission (index 0) swaps every ask for the product-building one. */
const SAAS_ASK = 'Shipping an MVP for real? Zare builds it with you, or staffs the team that does.';

describe('resultCta: one line per outcome', () => {
  it('1. mostly embedded, within budget: quotes the saving', () => {
    const c = game(0, [E, E, E, E, E]);
    const cta = resultCta(c);
    expect(cta.key).toBe('embedded:within');
    expect(cta.text).toBe(
      `You'd save ${fmtUsd(c.localAll - c.spent)} against hiring locally. ${SAAS_ASK}`,
    );
    expect(cta.text).toContain('$108,600');
    // The same outcome on a mission without its own ask keeps the standard one.
    expect(resultCta(game(1, [E, E, E, E, E])).text).toBe(
      "You'd save $43,200 against hiring locally. Want this plan for your real team?",
    );
  });

  it('2. mostly embedded, over budget', () => {
    // Three embedded, the two dearest roles outsourced: $144,000 on $100,000.
    const c = game(0, [E, O, O, E, E]);
    expect(c.nEmb).toBe(3);
    expect(c.spent).toBeGreaterThan(c.m.budget);
    const cta = resultCta(c);
    expect(cta.key).toBe('embedded:over');
    expect(cta.text).toBe(
      `Right people, but one or two seats cost too much. A swap or two brings this in on budget. ${SAAS_ASK}`,
    );
    // Support mission, 4 embedded + the team lead outsourced: $60,600 on $60,000.
    const support = game(1, [O, E, E, E, O]);
    expect(resultCta(support).key).toBe('embedded:over');
    expect(resultCta(support).text).toBe(
      'Right people, but one or two seats cost too much. A swap or two brings this in on budget. Want us to map it for your team?',
    );
  });

  it('3. mostly local, within budget: quotes the days to full capacity', () => {
    // Support mission: three local hires, two embedded. Slowest hire is 40 days.
    const c = game(1, [L, E, E, L, L]);
    expect(c.spent).toBeLessThanOrEqual(c.m.budget);
    const cta = resultCta(c);
    expect(cta.key).toBe('local:within');
    expect(cta.text).toBe(
      'A strong team, but it took 40 days to get working. Want to see the version that starts in about 7?',
    );
  });

  it('4. mostly local, over budget: quotes the fully embedded cost', () => {
    const c = game(0, [L, L, L, L, L]);
    const cta = resultCta(c);
    expect(cta.key).toBe('local:over');
    expect(cta.text).toBe(`The same team with embedded talent would cost $69,900. ${SAAS_ASK}`);
  });

  it('5. mostly outsourced, within budget', () => {
    // Support mission: three agency packages, two embedded. List price is
    // $66,200 on a $60,000 budget; no mostly-outsourced team fits a budget
    // at list price, so this outcome only exists after the "lower burn"
    // event's 10% cut ($59,580).
    const c = game(1, [E, O, O, O, E], { costMult: 0.9 });
    expect(c.nOut).toBe(3);
    expect(c.spent).toBeLessThanOrEqual(c.m.budget);
    const cta = resultCta(c);
    expect(cta.key).toBe('outsourced:within');
    expect(cta.text).toBe(
      'Fast start, but an agency runs your work. Want the same speed with people inside your team?',
    );
  });

  it('6. mostly outsourced, over budget: quotes your cost and the embedded cost', () => {
    const c = game(0, [O, O, O, O, O]);
    const cta = resultCta(c);
    expect(cta.key).toBe('outsourced:over');
    expect(cta.text).toBe(
      `Agency margins put this at $229,500. Embedded, the same team would cost $69,900. ${SAAS_ASK}`,
    );
  });

  it('7. balanced, within budget: quotes the saving', () => {
    // Support mission, 2 embedded / 2 local / 1 outsourced: $58,200 on $60,000.
    const c = game(1, [E, L, L, O, E]);
    expect([c.nLocal, c.nOut, c.nEmb]).toEqual([2, 1, 2]);
    expect(c.spent).toBeLessThanOrEqual(c.m.budget);
    const cta = resultCta(c);
    expect(cta.key).toBe('balanced:within');
    expect(cta.text).toBe(
      `You'd save ${fmtUsd(c.localAll - c.spent)}. Want to know which of your real roles to hire, outsource or embed?`,
    );
  });

  it('8. balanced, over budget: quotes the fully embedded cost', () => {
    const c = game(0, [L, L, O, O, E]);
    expect([c.nLocal, c.nOut, c.nEmb]).toEqual([2, 2, 1]);
    const cta = resultCta(c);
    expect(cta.key).toBe('balanced:over');
    expect(cta.text).toBe(
      `Right idea, wrong mix. The same team embedded would cost $69,900. ${SAAS_ASK}`,
    );
  });

  it('9. fallback: a savings line with no saving to quote', () => {
    // Forced: no real game ends within budget without a saving (see the scan
    // below), so the figures are overridden to prove the guard itself.
    const base = game(0, [E, E, E, E, E]);
    for (const spent of [base.localAll, base.localAll + 5000, base.localAll - 40]) {
      const cta = resultCta({ ...base, spent, m: { ...base.m, budget: 1e9 } });
      expect(cta.key).toBe('embedded:within');
      expect(cta.fallback).toBe(true);
      expect(cta.text).toBe(RESULT_CTA_FALLBACK);
    }
    const balanced = game(1, [E, L, L, O, E]);
    const cta = resultCta({ ...balanced, spent: balanced.localAll, m: { ...balanced.m, budget: 1e9 } });
    expect(cta.key).toBe('balanced:within');
    expect(cta.text).toBe(RESULT_CTA_FALLBACK);
  });

  it('9. fallback: a value the message needs is missing', () => {
    const local = game(1, [L, E, E, L, L]);
    expect(resultCta({ ...local, maxDeploy: 0 }).text).toBe(RESULT_CTA_FALLBACK);
    expect(resultCta({ ...local, maxDeploy: NaN }).text).toBe(RESULT_CTA_FALLBACK);
    const over = game(0, [L, L, L, L, L]);
    expect(resultCta({ ...over, months: 0 }).text).toBe(RESULT_CTA_FALLBACK);
    expect(resultCta({ ...over, months: NaN }).text).toBe(RESULT_CTA_FALLBACK);
  });
});

describe('resultCta: every game a player can actually finish', () => {
  // All 243 teams on all 3 missions, filled in role order, through both
  // events with every choice: the event effects are the game's own.
  const finished: Calc[] = [];
  for (let mi = 0; mi < MISSIONS.length; mi++) {
    const roles = MISSIONS[mi].roles;
    for (let n = 0; n < 3 ** roles.length; n++) {
      const picks = roles.map((_, i) => (Math.floor(n / 3 ** i) % 3) as SourceIndex);
      const at = (filled: number, mods: Mods) =>
        calc({ mi, team: Object.fromEntries(roles.slice(0, filled).map((r, i) => [r, picks[i]])), mods });
      for (const first of EVENTS[0].choices) {
        for (const second of EVENTS[1].choices) {
          const mods = { ...EMPTY_MODS };
          for (const [ev, choice] of [[EVENTS[0], first], [EVENTS[1], second]] as const) {
            const c = at(ev.at, mods);
            const fx = choice.fx({ avgFlex: c.avgFlex, avgDeploy: c.avgDeploy });
            if (fx.costMult) mods.costMult *= fx.costMult;
            if (fx.capDelta) mods.capDelta += fx.capDelta;
            if (fx.evPts) mods.evPts += fx.evPts;
            if (fx.deadlineCut) mods.deadlineCut += fx.deadlineCut;
          }
          finished.push(at(roles.length, mods));
        }
      }
    }
  }

  it('produces a complete, well-formed line every time', () => {
    expect(finished).toHaveLength(3 * 243 * 4);
    const seen = new Map<string, number>();
    let fallbacks = 0;
    for (const c of finished) {
      const cta = resultCta(c);
      seen.set(cta.key, (seen.get(cta.key) ?? 0) + 1);
      if (cta.fallback) fallbacks++;
      expect(cta.text).not.toMatch(/[{}]|undefined|NaN|\$0\b|—/);
      expect(cta.text.length).toBeGreaterThan(20);
    }
    // All eight outcomes are reachable in real play, and none needs the fallback.
    expect([...seen.keys()].sort()).toEqual((Object.keys(RESULT_CTA_COPY) as ResultCtaKey[]).sort());
    expect(fallbacks).toBe(0);
  });

  it('"a swap or two brings this in on budget" is always true', () => {
    // Mostly embedded and over budget: moving the other one or two seats to
    // embedded lands on the fully embedded cost, under the same event modifiers.
    for (const c of finished) {
      if (resultCta(c).key !== 'embedded:over') continue;
      expect(c.filled.length - c.nEmb).toBeLessThanOrEqual(2);
      expect(fullyEmbeddedCost(c) * (c.spent / (c.filled.reduce((a, p) => a + p.monthly, 0) * c.months))).toBeLessThanOrEqual(c.m.budget);
    }
  });

  it('every mission-specific ask names a real mission', () => {
    const names = MISSIONS.map((m) => m.name);
    for (const name of Object.keys(RESULT_CTA_MISSION_ASK)) expect(names).toContain(name);
  });

  it('never quotes an embedded cost that is not actually cheaper and on budget', () => {
    for (const c of finished) {
      const { key } = resultCta(c);
      if (key === 'local:over' || key === 'outsourced:over' || key === 'balanced:over') {
        expect(fullyEmbeddedCost(c)).toBeLessThan(c.spent);
        expect(fullyEmbeddedCost(c)).toBeLessThanOrEqual(c.m.budget);
      }
    }
  });

  it('keeps the fixed "about 7" in the local line honest', () => {
    // The line contrasts the player's days with "about 7": every mission's
    // fully embedded team is working within 7 days, and every mostly-local
    // finish is slower than that.
    for (let mi = 0; mi < MISSIONS.length; mi++) {
      expect(game(mi, [E, E, E, E, E]).maxDeploy).toBeLessThanOrEqual(7);
    }
    for (const c of finished) {
      if (resultCta(c).key === 'local:within') expect(c.maxDeploy).toBeGreaterThan(7);
    }
  });
});
