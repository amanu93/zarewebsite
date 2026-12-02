/**
 * The Scale Challenge — game data.
 * Source: docs/scale-challenge-ui-mockups — the v3 mockup and the
 * claude-code-prompt.md spec beside it, which the CTO signed off. Talent
 * numbers, missions and events are verbatim from that spec; stats are /100
 * and monthly is USD.
 *
 * COLOUR IS THE ONE THING NOT TAKEN FROM THE MOCKUP, on instruction: it
 * paints EMBEDDED violet (#a78bfa) over a violet/blue arcade ground, and
 * this page wears the Zare teal instead so it belongs to the site. Every
 * other visual decision — the animations, their timings and easings, the
 * surface alphas, the layout — is the mockup's. Local slate and outsourcing
 * amber are kept as-is: they are signal colours carrying meaning across the
 * whole game, not brand ones.
 */

export type RoleKey =
  | 'be' | 'ai' | 'ux' | 'qa' | 'pm' | 'ops'
  | 'cs1' | 'da'
  | 'sales' | 'mkt' | 'csm' | 'gtm1' | 'gtm2';

export type SourceIndex = 0 | 1 | 2; // local | outsourced | embedded

export interface Candidate {
  name: string;
  monthly: number;
  deploy: number; // days to productive
  skill: number;
  integ: number;
  flex: number;
}

/**
 * Which mark sits on a level card. A key, not a component, so this file
 * stays plain data — the mapping to an icon lives with the UI that draws it.
 */
export type MissionIcon = 'rocket' | 'growth' | 'expand';

export interface Mission {
  name: string;
  /** Still the level NUMBER, used by the "Level 01" line. */
  glyph: string;
  iconBg: string;
  /** The tile's mark. Says what the mission is; the number is beneath it. */
  icon: MissionIcon;
  desc: string;
  budget: number;
  days: number;
  goal: string;
  roles: RoleKey[];
  /** Difficulty, 1–5, shown as filled pips on the level card (v3). */
  stars: number;
}

export interface Source {
  key: 'local' | 'out' | 'emb';
  label: string;
  tagline: string;
  short: string;
  badge: string;
  mgmt: string;
  color: string;
  bg: string;
  per: string;
  steps: string[];
}

export interface EventChoiceEffect {
  costMult?: number;
  capDelta?: number;
  evPts?: number;
  deadlineCut?: number;
  toast: string;
}

export interface GameEvent {
  at: number; // fires when the Nth role is filled
  title: string;
  desc: string;
  choices: {
    label: string;
    sub: string;
    fx: (c: { avgFlex: number; avgDeploy: number }) => EventChoiceEffect;
  }[];
}

const mk = (
  name: string, monthly: number, deploy: number,
  skill: number, integ: number, flex: number,
): Candidate => ({ name, monthly, deploy, skill, integ, flex });

export const ROLES: Record<RoleKey, string> = {
  be: 'Backend & DevOps Engineer', ai: 'AI/ML Engineer', ux: 'UI/UX Designer',
  qa: 'QA Engineer', pm: 'Project Manager', ops: 'Operations Specialist',
  cs1: 'Support Specialist', da: 'Data Analyst',
  sales: 'Sales Lead', mkt: 'Marketing Specialist', csm: 'Customer Success Specialist',
  gtm1: 'Senior GTM & Automation Engineer', gtm2: 'GTM & Automation Engineer',
};

export const LEAD_ROLES: RoleKey[] = ['pm', 'sales'];

/**
 * Per role: [local hire, outsourced package, embedded talent].
 *
 * MONTHLY PRICES were re-based on 2026-12-02, on instruction; they are no
 * longer the mockup's. The skill/integration/flexibility stats and the local
 * and outsourced deploy days are still the mockup's. Embedded deploy days
 * were doubled the same day (4-7 became 8-14) so that Zare promises "up to
 * 2 weeks", in line with the 1-2 weeks in the Services and Pricing schedule.
 *
 * - Embedded (Zare): the Level III monthly rate (160 hrs) from "Zare
 *   Innovations Services and Pricing", November 2026. Roles with no line in
 *   that schedule were set by the founder: Operations Specialist $2,500,
 *   Support Team Lead $2,000, Data Analyst $3,000, QA & Training Lead $2,000,
 *   Support Specialist $1,600 (the Executive / Virtual Assistant II rate).
 *   Zare's fee is all-in, so the two options below are full cost as well.
 * - Local hire: the full monthly cost of a US employee. BLS median annual
 *   salary for the nearest occupation (Occupational Outlook Handbook, May
 *   2025; project management specialists May 2024), divided by 12, then by
 *   0.685, the wage share of total compensation for full-time private
 *   industry workers (BLS Employer Costs for Employee Compensation, June
 *   2026), rounded to $100. Occupations used: software developers (be),
 *   computer and information research scientists (ai), web and digital
 *   interface designers (ux), software QA
 *   analysts and testers (qa), project management specialists (pm), business
 *   operations specialists (ops), first-line supervisors of office and
 *   customer service representatives (cs1, csm), operations research
 *   analysts (da), sales representatives of services (sales), market
 *   research analysts and marketing specialists (mkt), software developers
 *   (gtm1) and computer systems analysts (gtm2).
 * - Outsourced: an ESTIMATE, not a sourced figure. The midpoint of published
 *   2026 agency hourly rates, averaged across India, the Philippines, Ukraine
 *   and Europe, at 160 hours: engineers ~$53, project manager ~$44, designer
 *   ~$37, QA ~$31, support agent ~$15. No published rates were found for
 *   ops, sl, da and qt, which are scaled from the nearest role, nor for the
 *   AI/ML engineer, set at ~$65 (the engineer rate plus a specialist premium).
 *
 * ROLES were revised on 2026-12-02, on instruction: the SaaS mission drops
 * the Frontend Engineer for an AI/ML Engineer (Zare Level III, $5,600), and
 * the Backend Engineer becomes Backend & DevOps (both $4,000 at Level III).
 * The support mission became "Scale Your GTM & Sales Team", staffed like the
 * largest Growth Pod (two sales and marketing people, a customer success
 * person, a senior and a second GTM/automation engineer). Zare prices for
 * it: Sales Lead at SDR III ($2,240), Marketing Specialist III ($2,560),
 * Customer Success at Executive / Virtual Assistant III ($2,240), and the
 * two engineers at Full Stack III ($4,000) and II ($2,240), the nearest
 * lines in the schedule. Agency prices for these five are estimates too.
 *
 * The one rule to keep if these change: for every role, embedded is the
 * cheapest option (scale-challenge/engine.test.ts checks it).
 */
export const TALENT: Record<RoleKey, [Candidate, Candidate, Candidate]> = {
  be: [mk('Daniel Kim', 16500, 45, 92, 98, 45), mk('MVP Development Team', 8500, 14, 91, 72, 75), mk('Arjun Mehta', 4000, 14, 90, 94, 95)],
  ai: [mk('Sarah Lowell', 17100, 45, 91, 97, 45), mk('AI Build Team', 10400, 14, 91, 71, 75), mk('Lena Petrova', 5600, 14, 90, 93, 95)],
  ux: [mk('Marcus Webb', 12700, 40, 89, 96, 46), mk('UI/UX Design Sprint', 5900, 10, 92, 70, 78), mk('Camila Reyes', 2880, 14, 88, 92, 94)],
  qa: [mk('Priya Nair', 12700, 38, 88, 96, 46), mk('QA & Testing Package', 4900, 12, 89, 71, 77), mk('Tomás Silva', 2560, 10, 87, 93, 95)],
  pm: [mk('James Okafor', 12300, 44, 93, 98, 44), mk('Delivery Management Retainer', 7000, 14, 88, 68, 74), mk('Nadia Hassan', 3200, 14, 90, 92, 94)],
  ops: [mk('Emily Chen', 10100, 40, 89, 96, 45), mk('Operations Setup Project', 2900, 12, 88, 70, 76), mk('Kwame Boateng', 2500, 12, 88, 93, 95)],
  cs1: [mk('Kevin Walsh', 5400, 35, 86, 95, 47), mk('Customer Support Operation', 2400, 9, 85, 70, 78), mk('Rhea Santos', 1600, 8, 86, 92, 95)],
  da: [mk('Alex Fontaine', 10800, 42, 90, 96, 45), mk('Data Migration Project', 6400, 13, 89, 71, 76), mk('Ivan Marinov', 3000, 14, 89, 92, 94)],
  sales: [mk('Rachel Torres', 8300, 38, 91, 97, 45), mk('Outbound Sales Package', 3200, 10, 87, 69, 76), mk('Ana Oliveira', 2240, 10, 89, 93, 95)],
  mkt: [mk('Dana Brooks', 9600, 38, 88, 96, 46), mk('Marketing Retainer', 3500, 11, 87, 69, 76), mk('Grace Njeri', 2560, 10, 87, 92, 95)],
  csm: [mk('Monica Reed', 5400, 35, 86, 95, 47), mk('Customer Success Operation', 2400, 9, 85, 70, 78), mk('Yusuf Adeyemi', 2240, 8, 86, 92, 95)],
  gtm1: [mk('Victor Almeida', 16500, 45, 92, 98, 45), mk('RevOps Automation Team', 8500, 14, 91, 72, 75), mk('Selam Tesfaye', 4000, 14, 90, 94, 95)],
  gtm2: [mk('Nina Kowalski', 12900, 42, 89, 96, 45), mk('CRM Integration Package', 6400, 13, 89, 71, 76), mk('Biruk Haile', 2240, 12, 88, 93, 95)],
};

export const MISSIONS: Mission[] = [
  { name: 'Launch a SaaS Product', glyph: '01', icon: 'rocket', iconBg: 'linear-gradient(135deg,#40c1c7,#1a737a)', desc: 'Ship a product MVP before the runway clock runs out.', budget: 100000, days: 90, goal: 'Ship MVP in 90 days', roles: ['pm', 'be', 'ai', 'ux', 'qa'], stars: 2 },
  { name: 'Scale Your GTM & Sales Team', glyph: '02', icon: 'growth', iconBg: 'linear-gradient(135deg,#4facfe,#1e6fd9)', desc: 'Demand is outrunning the team. Add sales, marketing and automation capacity before the quarter closes.', budget: 60000, days: 60, goal: 'GTM team fully staffed', roles: ['sales', 'mkt', 'csm', 'gtm1', 'gtm2'], stars: 3 },
  { name: 'Expand Operations Fast', glyph: '03', icon: 'expand', iconBg: 'linear-gradient(135deg,#10cfd1,#0e8f91)', desc: 'New market, new region. Stand up an operations backbone in one quarter.', budget: 80000, days: 75, goal: 'Ops live in new region', roles: ['pm', 'ops', 'da', 'be', 'cs1'], stars: 3 },
];

/**
 * The embedded option is Zare's own offering, so it carries the name — and,
 * wherever it is offered as a card, the Zare logo (the start screen's option
 * card in game.tsx, the choice cards' badge row in board.tsx). Renamed from the mockup's 'EMBEDDED TALENT' on request,
 * 2026-11-19; the other two stay generic on purpose.
 */
export const SOURCES: [Source, Source, Source] = [
  { key: 'local', label: 'LOCAL FULL-TIME HIRE', tagline: 'Recruit and employ directly.', short: 'Own the hire.', badge: 'PERMANENT', mgmt: 'Client-managed', color: '#94a3b8', bg: 'rgba(148,163,184,.13)', per: '/month',
    steps: ['Job posted', 'Candidate search', 'Interviewing', 'Offer', 'Onboarding'] },
  { key: 'out', label: 'PROJECT OUTSOURCING', tagline: 'Give the project to an external team.', short: 'Outsource the outcome.', badge: 'AGENCY MANAGED', mgmt: 'Agency manages execution', color: '#f5b458', bg: 'rgba(245,180,88,.13)', per: '/month equivalent',
    steps: ['Project brief', 'Agency team assembled', 'External delivery', 'Milestone', 'Handoff'] },
  { key: 'emb', label: 'ZARE EMBEDDED TALENT', tagline: 'Add vetted talent directly to your team.', short: 'Extend your team.', badge: 'WORKS INSIDE YOUR TEAM', mgmt: 'You direct the work · provider supports the talent', color: '#40c1c7', bg: 'rgba(64,193,199,.15)', per: '/month',
    steps: ['Role requested', 'Pre-vetted match found', 'Client interview', 'Deployed'] },
];

export const EVENTS: GameEvent[] = [
  { at: 2, title: 'Investor wants lower burn', desc: 'Your lead investor just reviewed the numbers and wants monthly burn down — without gutting delivery.', choices: [
    { label: 'Flex your capacity down', sub: 'Works best with flexible sourcing models',
      fx: (c) => c.avgFlex >= 75
        ? { costMult: 0.9, evPts: 55, toast: 'Flexible contracts absorbed the cut. Burn −10%.' }
        : { costMult: 0.95, capDelta: -6, evPts: 15, toast: 'Fixed employment costs limited the cut. Delivery dipped.' } },
    { label: 'Protect the plan', sub: 'Hold spend steady, keep full capacity',
      fx: () => ({ evPts: 25, toast: 'Investor unconvinced — but delivery intact.' }) },
  ]},
  { at: 4, title: 'Deadline moved forward', desc: 'The board pulled launch in by 15 days. Speed to full capacity just became everything.', choices: [
    { label: 'Sprint with what you have', sub: 'Wins if your team ramps quickly',
      fx: (c) => c.avgDeploy <= 15
        ? { deadlineCut: 15, capDelta: 6, evPts: 55, toast: 'Your team was already ramped. Sprint on.' }
        : { deadlineCut: 15, capDelta: -8, evPts: 5, toast: 'Slow ramp-up hurt the sprint.' } },
    { label: 'Buy time with overtime pay', sub: 'Cost +8%, schedule protected',
      fx: () => ({ deadlineCut: 15, costMult: 1.08, evPts: 30, toast: 'Overtime covered the gap — at a price.' }) },
  ]},
];

/* ------------------------------------------------------------------ v3 copy
   The start and results screens the CTO signed off in
   docs/scale-challenge-ui-mockups/Scale Challenge v3.dc.html, spelled out in
   claude-code-prompt.md beside it. Verbatim: this is approved copy, and the
   spec closes by asking that the numbers and the three-model framing not be
   changed without checking first.
   ------------------------------------------------------------------------ */

/** The pill above the title, with its pulsing dot. */
export const START_PILL = 'A 2-minute staffing strategy game';

/** Title, split so the second line can carry the gradient. */
export const START_TITLE: [string, string] = ['THE SCALE', 'CHALLENGE'];

export const START_SUBLINE =
  'Build a 5-person team in 90 days on a $100K budget.';

export const START_BODY =
  'Every role can be filled three ways. Your choices set your cost, your speed, and how much of the work you have to manage yourself. Finish the mission and see exactly what your staffing mix would cost in real life.';

/**
 * The three OPTION cards. Indexes match SOURCES, so the model name, one-liner
 * and colour are read from there — only the trade-off line is new here.
 */
export const START_TRADEOFFS: [string, string, string] = [
  'Costs most, takes ~45 days, fully yours.',
  'Starts fast, agency runs it, margin costs you.',
  'Vetted people inside your team in up to 2 weeks.',
];

export const START_WALKAWAY_TITLE = 'What you walk away with';

export const START_WALKAWAY: string[] = [
  'The real cost of your team, three different ways',
  'How many days until your team is actually working',
  'Which roles to hire, outsource, or embed — and why',
  'A scale score out of 1000 and your strategist rank',
];

export const START_CTA = '▶  PLAY — pick your mission';

export const START_CHIPS: string[] = [
  '⏱ 2 minutes',
  '3 missions',
  '15 talent cards',
  'no sign-up to play',
];

export const MISSION_STEP_LABEL = 'Step 1 of 3 — choose a level';

export const MISSION_INTRO =
  'Each mission gives you a budget, a deadline, and 5 roles to fill.';

/**
 * Strategist rank, by score. Ordered high to low; the first threshold the
 * score clears wins, so ROOKIE's 0 is the floor.
 */
export const RANKS: { min: number; name: string }[] = [
  { min: 850, name: 'ELITE STRATEGIST' },
  { min: 700, name: 'SENIOR STRATEGIST' },
  { min: 550, name: 'STRATEGIST' },
  { min: 400, name: 'OPERATOR' },
  { min: 0, name: 'ROOKIE' },
];

/* ------------------------------------------------------------ results CTA
   The one line above "Book a call" on the results screen, chosen by how the
   game ended. EDIT THE COPY HERE; the choosing lives in
   lib/scale-challenge/result-cta.ts.

   Each line is two parts, shown as one sentence run:
     lead  what happened in this game
     ask   the question that leads into "Book a call"

   Key = "<mix>:<budget>".
     mix     embedded | local | outsourced  that option filled 3+ of the 5 roles
             balanced                       no option did
     budget  within                         total spend at or under the budget
             over                           above it

   Placeholders, filled from the figures the results screen already shows:
     {savings}       Potential savings (fully local cost minus your cost)
     {yourCost}      Your model
     {embeddedCost}  the same mission with all five roles embedded
     {days}          Time to full capacity

   RESULT_CTA_FALLBACK is shown instead whenever a placeholder has no value,
   and for the two savings lines when there is no saving to quote.
   ------------------------------------------------------------------------ */

export type ResultMix = 'embedded' | 'local' | 'outsourced' | 'balanced';
export type ResultBudget = 'within' | 'over';
export type ResultCtaKey = `${ResultMix}:${ResultBudget}`;

export const RESULT_CTA_COPY: Record<ResultCtaKey, { lead: string; ask: string }> = {
  'embedded:within': {
    lead: "You'd save {savings} against hiring locally.",
    ask: 'Want this plan for your real team?',
  },
  // "One or two" on purpose: a mostly embedded team has at most two other
  // seats, and swapping them always brings the mission in on budget.
  'embedded:over': {
    lead: 'Right people, but one or two seats cost too much. A swap or two brings this in on budget.',
    ask: 'Want us to map it for your team?',
  },
  'local:within': {
    lead: 'A strong team, but it took {days} days to get working.',
    ask: 'Want to see the version that starts in about two weeks?',
  },
  'local:over': {
    lead: 'The same team with embedded talent would cost {embeddedCost}.',
    ask: 'Want to see how?',
  },
  'outsourced:within': {
    lead: 'Fast start, but an agency runs your work.',
    ask: 'Want the same speed with people inside your team?',
  },
  'outsourced:over': {
    lead: 'This mix comes to {yourCost}. Embedded, the same team would cost {embeddedCost}.',
    ask: 'Want to see how?',
  },
  'balanced:within': {
    lead: "You'd save {savings}.",
    ask: 'Want to know which of your real roles to hire, outsource or embed?',
  },
  'balanced:over': {
    lead: 'Right idea, wrong mix. The same team embedded would cost {embeddedCost}.',
    ask: 'Want us to map yours?',
  },
};

/**
 * A mission can swap the ask for its own, keeping the outcome's lead. Keyed by
 * mission name (MISSIONS[n].name). The SaaS mission is "ship an MVP", so its
 * ask sells both halves of the firm: building the product, and the team.
 */
export const RESULT_CTA_MISSION_ASK: Record<string, string> = {
  'Launch a SaaS Product':
    'Shipping an MVP for real? Zare builds it with you, or staffs the team that does.',
};

export const RESULT_CTA_FALLBACK = 'Want to see the mix that fits your real team?';

/* ------------------------------------------------------------ the steps
   Copy for the step-by-step flow (2026-12): short names for the three
   options as they appear on the role cards, and the flow's own labels.
   ------------------------------------------------------------------------ */

/** Indexes match SOURCES. Short enough for a switch on a phone. */
export const SOURCE_SHORT: [string, string, string] = ['In-house hire', 'Agency', 'Zare embedded'];

export const BUILDER_COPY = {
  missionLabel: 'Pick a mission',
  start: 'Start the mission',
  roleHint: 'Pick one of the three. You can come back and change it.',
  eventLabel: 'Something just happened',
  eventHint: 'Pick your response.',
  back: 'Back',
  changeTeam: 'Change my team',
  playAgain: 'Play again',
} as const;
