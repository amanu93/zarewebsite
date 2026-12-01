/**
 * The Scale Challenge: which call-to-action line a finished game earns.
 *
 * Pure and display-only. It reads the figures `calc()` already produced and
 * picks a line from RESULT_CTA_COPY (content/scale-challenge.ts); it changes
 * no score and no cost.
 */
import {
  RESULT_CTA_COPY, RESULT_CTA_FALLBACK, RESULT_CTA_MISSION_ASK, TALENT,
  type ResultBudget, type ResultCtaKey, type ResultMix,
} from '@/content/scale-challenge';
import { fmtUsd, type Calc } from './engine';

/** An option is "mostly" the mix once it fills this many of the five roles. */
const MOSTLY = 3;

export function resultMix(c: Calc): ResultMix {
  if (c.nEmb >= MOSTLY) return 'embedded';
  if (c.nLocal >= MOSTLY) return 'local';
  if (c.nOut >= MOSTLY) return 'outsourced';
  return 'balanced';
}

export function resultBudget(c: Calc): ResultBudget {
  return c.spent <= c.m.budget ? 'within' : 'over';
}

/**
 * The mission staffed entirely with embedded talent. Display-only, and built
 * exactly as the engine builds `localAll` and `outAll`: list prices over the
 * mission's months, with no event modifiers.
 */
export function fullyEmbeddedCost(c: Calc): number {
  return c.m.roles.reduce((a, k) => a + TALENT[k][2].monthly, 0) * c.months;
}

/** A dollar figure as the results screen prints it, or null if there is none to print. */
function usd(n: number): string | null {
  if (!Number.isFinite(n) || n <= 0) return null;
  const text = fmtUsd(n);
  return text === '$0' ? null : text;
}

export interface ResultCta {
  /** Which outcome was detected, even when the fallback line is shown. */
  key: ResultCtaKey;
  text: string;
  fallback: boolean;
}

export function resultCta(c: Calc): ResultCta {
  const key: ResultCtaKey = `${resultMix(c)}:${resultBudget(c)}`;
  const copy = RESULT_CTA_COPY[key];
  // The outcome's lead, then the mission's own ask where it has one.
  const template = copy ? `${copy.lead} ${RESULT_CTA_MISSION_ASK[c.m.name] ?? copy.ask}` : '';

  const values: Record<string, string | null> = {
    savings: usd(c.localAll - c.spent),
    yourCost: usd(c.spent),
    embeddedCost: usd(fullyEmbeddedCost(c)),
    days: c.maxDeploy > 0 ? String(c.maxDeploy) : null,
  };

  let missing = !template;
  const text = template.replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = values[name];
    if (value == null) missing = true;
    return value ?? '';
  });

  return missing
    ? { key, text: RESULT_CTA_FALLBACK, fallback: true }
    : { key, text, fallback: false };
}
