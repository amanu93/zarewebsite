/**
 * Growth Pods and Build Pods: the two packaged offers, one per category.
 * Build Pods sit under 01 Technology & AI, Growth Pods under 02 Embedded
 * Teams (Business Operations).
 *
 * Copy, prices and ranges are carried over from the approved standalone
 * pages (amanu93/zare-growth-pod) and the Growth Pods and Build Pods
 * explainer of 2 December 2026. Outcome figures are ranges by design: a
 * client's targets are confirmed in discovery, after we study their market,
 * products or services, and sales so far. Do not turn a range into a
 * promise anywhere on the site.
 *
 * Testimonials reuse content/testimonials.ts where they exist. The CRDLE
 * quote is new here and is client-supplied; see its note below.
 */

import { testimonials, type Testimonial } from '@/content/testimonials';

export type PodKey = 'growth' | 'build';

export const podPages: Record<PodKey, { name: string; href: string; kind: string }> = {
  growth: { name: 'Growth Pods', href: '/pods/growth', kind: 'Sales and marketing team' },
  build: { name: 'Build Pods', href: '/pods/build', kind: 'Software team' },
};

export interface PodTier {
  name: string;
  price: string;
  period: string;
  summary: string;
}

export interface IconItem {
  /** Key into the page's icon map; keeps icons out of the data layer. */
  icon: string;
  title: string;
  body: string;
}

export interface PodLogo {
  name: string;
  src: string;
}

/**
 * The "how we compare" band. Figures use the Scale Challenge basis
 * (content/scale-challenge.ts): US in-house is BLS salary plus benefits, the
 * agency figure is an estimate, and both are summed for the pod's roles.
 * In `rows`, each entry is [measure, zare, agency, inHouse]; a leading "x "
 * or "v " on a competitor cell draws a cross or a check.
 */
export interface PodBattle {
  title: string;
  titleAccent: string;
  lead: string;
  barLabel: string;
  /**
   * `share` is the bar length as a percentage of the track. `per` is set in a
   * smaller weight after the amount; `note` carries the annual figure.
   */
  bars: { label: string; amount: string; per: string; note: string; share: number; zare?: boolean }[];
  barLine: string;
  tiles: { title: string; body: string }[];
  columns: [string, string, string];
  rows: [string, string, string, string][];
  footnote: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Step {
  title: string;
  body: string;
}

const byClient = (name: string): Testimonial => {
  const t = testimonials.find((x) => x.attribution === name);
  if (!t) throw new Error(`Missing testimonial: ${name}`);
  return t;
};

/**
 * The client band under both heroes: the full "Our Clients" grid on page 2
 * of the Company Profile 2026, in its order. Each mark sits on a white plate
 * in its own colours. Sabbell, Gursha, Just Kids, Sunbeam ABA Center, AHF and
 * Kazana Group were extracted from the profile PDF and are low resolution;
 * replace them when originals arrive.
 */
export const podLogos = {
  label: 'Trusted by 20+ clients across the US, Europe and Africa',
  items: [
    { name: 'Mastercard Foundation Africa Growth Fund', src: '/clients/africa-growth-fund.svg' },
    { name: 'AFIG Funds', src: '/clients/afig-funds.png' },
    { name: 'Joveo', src: '/clients/joveo.svg' },
    { name: 'KEFI Gold and Copper', src: '/clients/KEFI.png' },
    { name: 'Tenasol', src: '/clients/tenasol.avif' },
    { name: 'Pickrell Global Technologies', src: '/clients/pickrell.png' },
    { name: 'Kagool', src: '/clients/kagol.svg' },
    { name: 'KeySquare Labs', src: '/clients/keysquare.png' },
    { name: 'Stratech Consulting', src: '/clients/stratech.webp' },
    { name: '10.13 Enterprise', src: '/clients/10-13.png' },
    { name: 'USP Transportation', src: '/clients/usp.webp' },
    { name: 'HK Financial Advisory', src: '/clients/hk-financial.svg' },
    { name: 'Sabbell', src: '/clients/sabbell.png' },
    { name: 'Gursha Ethiopian Kitchen', src: '/clients/gursha.png' },
    { name: 'Just Kids', src: '/clients/just-kids.png' },
    { name: 'Sunbeam ABA Center', src: '/clients/sunbeam.png' },
    { name: '251 Marketing', src: '/clients/251-logo.png' },
    { name: 'CRDLE', src: '/clients/crdle.png' },
    { name: 'AHF', src: '/clients/ahf.png' },
    { name: 'Africa Communications Media Group', src: '/clients/acmg.png' },
    { name: 'Kazana Group', src: '/clients/kazana.png' },
    { name: 'Medrafa', src: '/clients/medrafa.png' },
    { name: 'Exelia Technologies', src: '/clients/exelia.png' },
    { name: 'Signature Residence', src: '/clients/signature-residence.png' },
  ] satisfies PodLogo[],
};

/* ------------------------------------------------------------------ */
/* Growth Pods                                                          */
/* ------------------------------------------------------------------ */

export const growth = {
  metaDescription:
    // Kept to about 155 characters so search results show it whole.
    'Your own sales and marketing team, without the hiring: a dedicated team under your direction, with our people, workspace and IT. One monthly invoice.',
  eyebrow: 'Embedded Teams · Growth Pods',
  title: 'Your own sales and marketing team.',
  titleAccent: 'Without the hiring.',
  intro:
    'Your strategy. Your direction. Our people. A dedicated sales, marketing and automation team that works only for you, inside your tools, on the work you assign. We recruit, employ, equip and support them. One monthly invoice.',
  tiers: [
    {
      name: 'Ignite',
      price: '$5,000',
      period: 'per month',
      summary: '1 sales and marketing support professional + 1 GTM/automation engineer',
    },
    {
      name: 'Accelerate',
      price: '$7,500',
      period: 'per month',
      summary: 'Sales support lead + marketing support lead + GTM/automation engineer',
    },
    {
      name: 'Scale',
      price: 'from $15,000',
      period: 'per month',
      summary:
        '2 sales and marketing professionals + customer success + 2 GTM/automation engineers, 1 senior',
    },
  ] satisfies PodTier[],
  heroNote:
    'Outcome ranges are confirmed in discovery, before you commit to targets. Plus a one-time $3,000 executive dashboard licensing fee at contract signature.',
  logos: podLogos,

  outcomes: {
    title: 'What your pod delivers',
    lead: 'These are the results our pods are built to deliver. Meetings, revenue and engagement are shown as ranges: before we put a number on your business, discovery looks at your market, your products or services, and your sales so far, and we confirm your targets with you at kickoff. Weekly touches are fixed for each pod. Meetings and engagement are measured at month 6; revenue is a 12-month estimate.',
    callout: {
      strong: 'All figures are ranges, subject to discovery.',
      rest: 'We confirm your numbers after studying your market, your products or services, and your sales so far.',
    },
    rows: [
      {
        label: 'Qualified meetings booked',
        highlight: true,
        values: [
          ['2–4', 'per month · Ignite'],
          ['6–12', 'per month · Accelerate'],
          ['12–25', 'per month · Scale'],
        ],
      },
      {
        label: 'Outreach touches a week',
        highlight: true,
        values: [
          ['500', 'per week · Ignite'],
          ['650', 'per week · Accelerate'],
          ['800', 'per week · Scale'],
        ],
      },
      {
        label: 'Estimated revenue growth*',
        values: [
          ['+5–12%', 'within 12 months · Ignite'],
          ['+8–15%', 'within 12 months · Accelerate'],
          ['+15–35%', 'within 12 months · Scale'],
        ],
      },
      {
        label: 'Founder time on outreach and day-to-day management',
        values: [
          ['20%', 'less · Ignite'],
          ['35%', 'less · Accelerate'],
          ['50%', 'less · Scale'],
        ],
      },
      {
        label: 'Recruitment time and cost',
        values: [['50%', 'less · every pod']],
        note: 'Send us a job description for any role, inside the pod or beyond it. We source, screen and present vetted candidates; your team only does the final interview.',
      },
    ] as { label: string; highlight?: boolean; values: [string, string][]; note?: string }[],
    engagement: {
      title: 'Engagement, measured at month 6 alongside the meetings',
      lead: 'Where typical cold outreach lands, and the range we aim for. Your targets are confirmed in discovery. All of it shows on your dashboard from week three.',
      columns: ['Engagement metric', 'Typical cold outreach', 'Our target range by month 6'],
      rows: [
        ['Cold email reply rate', '3% to 5%', '3% to 5%', ''],
        ['Cold email open rate', 'about 28%', '28% to 35%', ''],
        ['LinkedIn connection acceptance', 'about 30%', '30% to 35%', ''],
        ['LinkedIn message reply rate', 'about 10%', '8% to 12%', ''],
        ['Founder post engagement rate', 'about 2%', '2% to 4%', 'and up to 2x the reach'],
        ['Follow-ups per lead', '1 or none', '3 to 5', 'over 14 days'],
        ['Time to answer an inbound lead', 'hours to days', 'under 5 minutes', '(Scale)'],
      ] as [string, string, string, string][],
    },
    footnote:
      '*Estimated range from past engagements. We book and prep the meetings; your team closes them, so growth depends on your close rate. At kickoff we walk through your current close rate and set the number together. A touch is one contact attempt with one prospect by email, LinkedIn or phone. Revenue is an estimate, and none of these ranges is a guarantee. Typical engagement rates are 2026 industry benchmarks from outreach platforms. Meeting, revenue and engagement ranges are narrowed to confirmed targets in discovery, then reviewed at month 6 and raised from there as your data allows.',
  },

  split: {
    title: 'You lead. They execute. We handle everything else.',
    lead: 'This is your team, not an agency running its own playbook. You decide the strategy, assign the work and close the sales. We supply and support the people who carry it out, and take every employment task off your desk.',
    you: [
      'Sales and marketing strategy',
      'Assigning the daily work and setting priorities',
      'Task supervision: what to work on and the quality of the output',
      'Closing sales and your commercial results',
    ],
    zare: [
      'Recruiting, screening and employing the team',
      'Payroll, HR, attendance and leave',
      'Workstations, internet, power and IT support',
      'Employment performance management and replacement, as the legal employer',
    ],
  },

  pods: {
    title: 'Pick the size of your team',
    lead: 'Every pod pairs sales and marketing people with an automation engineer, so the work gets done and your CRM, integrations and AI automations keep getting better. Role titles describe the type of work; the strategy stays with you.',
    cards: [
      {
        name: 'Ignite',
        price: '$5,000',
        roles: [
          ['Sales and marketing support professional', 'Prospect research, outreach administration, CRM updates, scheduling, content and campaign coordination, and reporting.'],
          ['GTM/automation engineer', 'CRM configuration, integrations, AI automation setup and maintenance, and troubleshooting.'],
        ],
      },
      {
        name: 'Accelerate',
        price: '$7,500',
        featured: true,
        roles: [
          ['Sales support lead', 'Prospect research, outreach administration, CRM updates, scheduling and reporting.'],
          ['Marketing support lead', 'Content and campaign coordination, and marketing reporting.'],
          ['GTM/automation engineer', 'CRM configuration, integrations, AI automation setup and maintenance, and troubleshooting.'],
        ],
      },
      {
        name: 'Scale',
        price: 'from $15,000',
        roles: [
          ['Two sales and marketing professionals', 'Prospect research, outreach administration, CRM updates, scheduling, content and campaign coordination, and reporting.'],
          ['Customer success professional', 'Onboarding coordination, account follow-ups, ticket handling and renewal administration.'],
          ['Two GTM/automation engineers, one senior', 'CRM configuration, integrations, AI automation setup and maintenance, and troubleshooting.'],
        ],
      },
    ] as { name: string; price: string; featured?: boolean; roles: [string, string][] }[],
  },

  included: {
    title: 'One fee covers the whole team',
    items: [
      { icon: 'userCheck', title: 'Talent and employment', body: 'Recruitment, screening, contracts, payroll, HR, attendance and leave, and a defined replacement procedure.' },
      { icon: 'desktop', title: 'Physical infrastructure', body: 'Workstation, desk, chair, standard computer, internet, electricity and routine maintenance.' },
      { icon: 'lifebuoy', title: 'Technical support', body: "Workstation setup, connectivity troubleshooting, standard IT help, and the engineers' working time." },
      { icon: 'message', title: 'Account support', body: 'A shared Zare account contact for operations, HR issues and escalations, and a monthly service review.' },
      { icon: 'chart', title: 'Executive dashboard', body: 'Built and wired to your CRM and tools, so you can see what the team is working on at any time. A $3,000 one-time licensing fee, due at contract signature, covers creation and integration.' },
      { icon: 'invoice', title: 'One invoice', body: 'Zare is the legal employer and handles payroll, HR and compliance for the team. You receive one monthly invoice.' },
    ] satisfies IconItem[],
    notIncluded:
      "Not included: sales and marketing strategy, sales leadership and closing, any outcome guarantee, ad spend, CRM and outreach subscriptions, AI and API usage, lead databases, specialized equipment, overtime, travel, dedicated account management, and engineering projects beyond the assigned engineers' capacity. The engineers' labor is in the fee; the systems they work in, and the usage costs those systems generate, are not. Any cost outside the fee needs your written approval first.",
  },

  start: {
    title: 'From first call to a working team, with you choosing who joins',
    steps: [
      { title: 'Pick a pod and sign', body: 'We talk through the work you need covered and agree the pod that fits.' },
      { title: 'Discovery', body: 'We study your market, your products or services and your sales so far, then confirm your meeting, revenue and engagement targets with you.' },
      { title: 'Recruitment', body: 'We source and screen candidates for every role and send you 2 to 3 per role.' },
      { title: 'You interview', body: 'You meet the candidates and choose who joins your team.' },
      { title: 'Employment and equipment', body: 'We employ the team and set up and test each workstation before the start date.' },
      { title: 'Onboarding and daily work', body: 'Your supervisor brings the team into your tools and directs the work. We handle HR and IT support in the background.' },
      { title: 'Monthly service review', body: 'Once a month we review attendance, support, staffing and anything you need changed.' },
    ] satisfies Step[],
  },

  battle: {
    title: 'Others sell you hours.',
    titleAccent: 'We build your pod around outcomes.',
    lead: 'Most outsourcing companies rent you an assistant by the hour and leave the results to you. A Growth Pod is a whole sales, marketing and automation team built around meeting, revenue and engagement targets, which we confirm with you in discovery. And it costs less.',
    barLabel: 'What the same five-person sales and marketing team costs',
    bars: [
      { label: 'Hired in the US', amount: '$52,700', per: 'a month', note: '$632,400 a year in salaries and benefits', share: 62 },
      { label: 'Outsourcing agency', amount: '$24,000', per: 'a month', note: '$288,000 a year at estimated agency rates', share: 28 },
      { label: 'Zare Growth Pod, Scale', amount: 'from $15,000', per: 'a month', note: 'from $180,000 a year, all-in, one invoice', share: 17.5, zare: true },
    ],
    barLine: '72% less than hiring in the US. 38% less than a typical outsourcing agency.',
    tiles: [
      { title: 'Lower price, higher bar', body: "Every person passes an eight-step vetting pipeline, and we pay at least 50% above Ethiopia's national average salary, so good people stay." },
      { title: 'Your working day', body: 'Addis Ababa is 7 to 8 hours ahead of US East and 1 to 2 hours from central Europe. India is 9.5 to 10.5 hours ahead, the Philippines 12 to 13.' },
      { title: 'Clear communication', body: 'English communication is assessed before anyone joins a pod. Your team works in your Slack, your standups and your tools.' },
      { title: 'We stay along', body: 'A monthly service review, HR and IT support in the background, and a replacement within 5 business days if someone leaves.' },
    ],
    columns: ['Zare Growth Pod', 'Outsourcing agency', 'US in-house hire'],
    rows: [
      ['The model', 'Outcome-based: built around meeting, revenue and engagement targets confirmed in discovery', 'x Billed by the hour or the seat', 'Salary, whatever the results'],
      ['Five-person team, per month', 'From $15,000 ($180,000 a year), all-in', 'About $24,000 ($288,000 a year)', 'About $52,700 ($632,400 a year)'],
      ['Who you get', 'A team: sales, marketing, customer success and automation engineers', 'One assistant per seat', 'One hire per role'],
      ['Works only for you', 'Dedicated, full time', 'Varies by plan', 'v Yes'],
      ['CRM and AI automation', 'Automation engineers in every pod', 'x Rarely included', 'x Hire separately'],
      ['Vetting', 'Eight-step pipeline, including a communication assessment and a practical project', 'Varies by provider', 'You run recruiting'],
      ['Time zone', '7 to 8 hours ahead of US East; 1 to 2 hours from central Europe', 'India 9.5 to 10.5 hours ahead; Philippines 12 to 13', 'v Same'],
      ['Time to start', '2 to 3 screened candidates per role within 10 business days', 'About 2 weeks', '3 to 9 weeks to a first candidate'],
      ['Payroll, HR and compliance', 'Handled by Zare as the legal employer', 'v Handled by the agency', 'x Yours to run'],
      ['If someone leaves', 'Replacement within 5 business days', 'Varies', 'x You re-hire'],
      ['Visibility', 'Executive dashboard and a monthly service review', 'x Timesheets', 'x Build it yourself'],
    ],
    footnote: 'How we got the numbers. US in-house: the US Bureau of Labor Statistics median salary for each of the five roles (May 2025: a sales representative, a marketing specialist, a customer service representative, a software developer and a systems analyst), plus benefits at the BLS employer cost ratio for private industry (wages are about 70% of total pay, June 2026). These are national medians, before recruiting fees, equipment and office costs; senior hires in major US cities cost more. Outsourcing agency: our estimate, the midpoint of published 2026 agency rates across India, the Philippines, Ukraine and Europe, at 160 hours a month. Time differences are against US Eastern time. Other columns describe typical providers; individual companies vary. Pod outcomes are ranges confirmed in discovery, not guarantees.',
  } satisfies PodBattle,

  clients: {
    title: 'What our clients say about the people we place',
    lead: 'Zare employs and manages every team member we place, and our clients notice.',
    quotes: [
      {
        // Client-supplied, December 2026; not yet in the Company Profile.
        // Verbatim. It contains "seamless", which is on the banned-word list
        // for our own copy; it stays because a client's words are not edited.
        text: 'The Customer Service Representative from Zare continues to be exemplary, consistently holding herself and her peers to the highest standards. She demonstrates outstanding leadership by proactively supporting her team and providing invaluable insights to management, ensuring seamless operations and enhanced customer satisfaction.',
        attribution: 'CRDLE',
        context: 'On the customer service team Zare placed',
        source: 'Pittsburgh, Pennsylvania',
        logo: '/clients/crdle.png',
      },
      {
        // Excerpt of the approved Exelia quote in content/testimonials.ts,
        // omission marked. Role-neutral on purpose for this page.
        text: 'We are all very impressed with… his professionalism, and how well he manages relationships with our clients. He is a diamond and we are extremely happy to have him as part of the Exelia family.',
        attribution: 'Exelia Technologies',
        context: 'On the team member Zare placed',
        source: byClient('Exelia Technologies').source,
        logo: '/clients/exelia.png',
      },
    ],
  },

  /**
   * Shown on the page (visible, open by default), marked up as FAQPage, and
   * listed in the Pods group on /faq. Drafts from the 2026-12 handoff, built
   * only from facts already in this file; final wording needs sign-off.
   */
  faq: [
    { q: 'What is a Growth Pod?', a: 'A Growth Pod is a dedicated sales, marketing, customer success and automation team that works under your direction. Zare employs the team, provides their workstations, IT and HR support, and sends you one monthly invoice.' },
    { q: 'How much does a Growth Pod cost?', a: 'Ignite is $5,000 a month, Accelerate $7,500 and Scale from $15,000, plus a one-time $3,000 executive dashboard licensing fee at contract signature.' },
    { q: 'Do you guarantee meetings or revenue?', a: 'No fixed numbers are promised up front. Targets are shown as ranges and confirmed in discovery, after we study your market, your products or services and your sales so far.' },
    { q: 'Who directs the team?', a: 'You do. Your supervisor brings the team into your tools and sets the work; Zare handles HR, payroll and IT in the background.' },
    { q: 'How quickly can a team start?', a: 'We send 2 to 3 screened candidates per role within 10 business days, and you interview and choose who joins.' },
    { q: 'What happens if someone leaves?', a: 'We provide a replacement within 5 business days.' },
    { q: 'What time zone does the team work in?', a: 'The team is in Addis Ababa, 7 to 8 hours ahead of US Eastern time and 1 to 2 hours from central Europe.' },
    { q: 'How does a Growth Pod compare with hiring in the US?', a: 'A comparable five-person team hired in the US costs about $52,700 a month in salaries and benefits, based on BLS medians. A Scale Growth Pod starts at $15,000 a month.' },
  ] satisfies Faq[],

  cta: {
    title: 'Get your own growth team',
    body: 'Tell us the work you want off your plate. In 30 minutes we will tell you which pod fits.',
  },
};

/* ------------------------------------------------------------------ */
/* Build Pods                                                           */
/* ------------------------------------------------------------------ */

export const build = {
  metaDescription:
    // Kept to about 155 characters so search results show it whole.
    'A Build Pod is a fully managed tech team embedded in your company. It builds whatever is on your list, for one fixed monthly fee, and stays after launch.',
  eyebrow: 'Technology & AI · Build Pods',
  title: 'A tech team embedded in your company.',
  titleAccent: 'Build whatever you want.',
  intro:
    'Until now, getting software built meant contracting an agency, and paying agency prices, every single time. A Build Pod is something new: a full tech team embedded in your organization, working as your own in-house engineering department. Full stack forward deployed engineers with AI/ML expertise, a project manager, a senior technical lead and QA. Fully managed by Zare. One fixed monthly fee.',
  tiers: [
    { name: 'Starter Pod', price: '$4,000', period: 'per month', summary: 'Your tools built one after another' },
    { name: 'Core Pod', price: '$8,000', period: 'per month', summary: 'Several tools in parallel, or a first product for market' },
    { name: 'Scale Pod', price: '$15,000', period: 'per month', summary: 'Ongoing product development' },
  ] satisfies PodTier[],
  heroNote:
    'Discovery is the first 2 weeks of your first month, included in the monthly fee. After launch, we stay with you.',
  logos: podLogos,

  shift: {
    title: 'You used to need an agency for every build. Not anymore.',
    lead: 'Agencies are expensive, and you pay again every time you need something new: another quote, another contract, another invoice, and a team that moves on the day you launch. A Build Pod is a different deal. The team is yours, it stays, and it builds whatever you put in front of it.',
    before: {
      title: 'Before: an agency, project by project',
      items: [
        'Agency prices, and a separate quote and contract for every build',
        'A team that learns your business, then leaves at launch',
        'Changes after launch mean a new project and a new bill',
        'You wait in their queue behind other clients',
      ],
    },
    after: {
      title: 'Now: your own Build Pod',
      items: [
        'One fixed monthly fee. Everything on your list gets built, in the order you choose',
        'The same people every month, working only for you and learning your business as they go',
        'New idea? It goes on the list. Change priorities every two weeks, with no new contract',
        'The team stays after launch, fixing and improving what it built',
        'You own every line of code, every design and every account',
      ],
    },
  },

  canBuild: {
    title: 'Whatever is next on your list, your team builds it',
    lead: 'Software is never one project. There is always the next dashboard, the next automation, the next portal. With a Build Pod you stop asking what each one will cost and start deciding what to build first.',
    items: [
      { icon: 'layout', title: 'Internal tools', body: 'Dashboards, ordering tools and the systems your team runs the business on.' },
      { icon: 'browser', title: 'Customer portals and web apps', body: 'Web applications and portals your customers log into.' },
      { icon: 'sparkles', title: 'Automations and AI assistants', body: 'Automate the repetitive work and put AI assistants to use in your operations.' },
      { icon: 'rocket', title: 'Products for market', body: 'Take a new product to market, with a senior engineer leading the build on Core or Scale.' },
      { icon: 'plug', title: 'Integrations', body: 'Connect your tools through services with documented, public APIs.' },
      { icon: 'users', title: 'No CTO needed', body: 'You do not have to manage engineers. A Zare project manager runs the team against your priorities. You decide what to build; we deliver working software.' },
    ] satisfies IconItem[],
    note: 'AI has made software faster to build. It has not made it easier to build software that is secure, reliable and able to grow with your business. That still takes experienced engineers who understand your operations, test what they ship, and stay with the product after launch.',
  },

  how: {
    title: 'From idea to working software',
    steps: [
      { title: 'Discovery: the first 2 weeks of month one', body: 'Included in your monthly fee, with no separate Discovery charge. Before a line of code is written, a Zare project manager and a senior engineer study how your business runs and map its processes. If you know what you want, we scope it. If not, we recommend the tools that would save the most time or money. You receive a process map, a prioritized roadmap and effort estimates.' },
      { title: 'Team assembly', body: 'We assign your dedicated engineers and project manager, and you meet the team.' },
      { title: 'Build in two-week cycles', body: 'Your project manager turns your priorities into a backlog. The team builds, tests and demonstrates working software every two weeks.' },
      { title: 'Launch', body: 'We deploy into hosting accounts you own, and hand over all code and documentation.' },
      { title: 'We stay along for the ride', body: 'Launch is not goodbye. While there is more to build, the same team keeps building the next thing on your list. When there is nothing new to build, you move to a Sustain maintenance plan and we keep your software running.' },
    ] satisfies Step[],
  },

  clients: {
    title: 'Software teams our clients are proud of',
    lead: 'From platforms we built to engineers we placed, here is what our clients say.',
    quotes: [
      { ...byClient('Mastercard Africa Growth Fund'), logo: '/clients/africa-growth-fund.svg' },
      { ...byClient('Pickrell Global Technologies'), logo: '/clients/pickrell.png' },
      { ...byClient('KeySquare Labs'), logo: '/clients/keysquare.png' },
    ],
  },

  showcase: {
    caseSlug: 'womentor-africa-mentorship-platform',
    /** Indexes into that case's `images`, in display order. */
    shots: [0, 1, 2, 5],
    eyebrow: 'Built by a Zare team',
    title: 'Womentor Africa, from first wireframe to production',
    lead: "An end-to-end mentorship platform for the Mastercard Africa Growth Fund, connecting women across Africa's investment industry with mentors. No off-the-shelf platform could match, manage and measure those relationships across markets, so a Zare team built one, with AI-driven matching at its core.",
    platformFeatures: {
      title: 'One platform for the whole programme',
      // Open item: confirm ready-made plan templates are live before this
      // goes to prospects.
      items: [
        { icon: 'sparkles', label: 'Rule-based and AI mentor matching' },
        { icon: 'stack', label: 'Custom-built or template mentorship plans' },
        { icon: 'message', label: 'Instant messaging' },
        { icon: 'calendar', label: 'Integrated calendar and reminders' },
        { icon: 'file', label: 'Shared resources' },
        { icon: 'compass', label: 'Training' },
        { icon: 'users', label: 'Community feed' },
        { icon: 'chart', label: 'Programme analytics and exports' },
      ],
      more: 'and more',
    },
    facts: [
      { icon: 'world', title: 'Live', body: 'In production across multiple African markets, running for the programme rather than held as a pilot.' },
      { icon: 'users', title: '12-person team', body: 'Based in Ethiopia, carrying the platform from ideation through launch as one accountable vendor.' },
      { icon: 'activity', title: '100+ active users', body: 'In the pilot phase, within the first 2 months.' },
    ] satisfies IconItem[],
    more: {
      title: "More we've built",
      lead: 'Internal tools, platforms and automations across the US, Europe and Africa.',
      projects: [
        { name: 'Tenasol', place: 'California', tag: 'Product design', logo: '/clients/tenasol.avif', body: 'A clinical data platform designed for administrators, doctors, nurses and patients: role-based interfaces, upload flows for six clinical data formats and a patient portal, delivered as a prototype and reusable design system.' },
        { name: 'AFIG Funds', place: 'Washington DC', tag: 'Data and reporting automation', logo: '/clients/afig-funds.png', body: 'CRM selection, automated ESG data collection, and intelligence reporting for a pan-African private equity firm.' },
        { name: 'KeySquare Labs', place: 'US', tag: 'Custom software', logo: '/clients/keysquare.png', body: 'A custom .NET geotagging and field-data system.' },
        { name: '251 Marketing', place: 'Ethiopia', tag: 'ERP and CRM', logo: '/clients/251-logo.png', body: 'A custom ERP and CRM for a marketing agency.' },
        { name: 'Medrafa', place: 'Ethiopia', tag: 'Operations dashboard', logo: '/clients/medrafa.png', body: 'A pharmaceutical operations dashboard with role-based access, built as a fixed-scope project.' },
      ],
    },
  },

  afterLaunch: {
    eyebrow: 'After launch',
    title: 'An agency ships and leaves. We stay along for the ride.',
    lead: 'Launch day is where most software projects are abandoned and where yours starts to matter. Your Build Pod is still there the next morning: the same people, who already know your business and your code.',
    items: [
      { icon: 'refresh', title: 'Fix and improve', body: 'Defects in what the team built get fixed, and real users always show you what to improve next.' },
      { icon: 'stack', title: 'Build the next thing', body: 'The roadmap does not end at launch. The next tool on your list starts in the next two-week cycle.' },
      { icon: 'updown', title: 'Grow or slow down', body: 'Move up a tier when you need more. When there is no new build on the roadmap, you move down to a Sustain maintenance plan and stop paying for a full team. Either way, we are still your team.' },
    ] satisfies IconItem[],
  },

  pricing: {
    title: 'Pick the size of your team',
    lead: 'Three sizes, one fixed monthly fee each. Discovery is included in all of them. Every engineer on your team is a full stack forward deployed engineer with AI/ML expertise.',
    cards: [
      { name: 'Starter Pod', price: '$4,000', best: 'Best when you want your tools built one after another. One engineer works through your list in the order you choose.', team: ['1 full stack forward deployed engineer', 'Project manager and business analyst', 'QA', 'Senior technical lead'] },
      { name: 'Core Pod', price: '$8,000', featured: true, best: 'Best for several tools in parallel, or a first product for market.', team: ['1 senior full stack forward deployed engineer as technical lead', '1 full stack forward deployed engineer', 'Project manager and business analyst', 'QA'] },
      { name: 'Scale Pod', price: '$15,000', best: 'Best for ongoing product development.', team: ['1 senior full stack forward deployed engineer as technical lead', '2 full stack forward deployed engineers', 'Project manager and business analyst', 'QA', 'DevOps'] },
    ] as { name: string; price: string; featured?: boolean; best: string; team: string[] }[],
    extras: [
      { icon: 'compass', title: 'Discovery', tag: 'Included in the monthly fee', body: 'The first 2 weeks of your first month, with no separate charge. A senior project manager and a senior engineer map your business and hand you a prioritized roadmap.' },
      { icon: 'shield', title: 'Sustain: maintenance', tag: '$950 to $4,400+ per month', body: 'For when there is no continuous build. Once your software is built and nothing new is on the roadmap, you move from a pod to one of our Essential, Growth or Dedicated maintenance plans. We keep your software running, fixed and up to date, and you can move back up to a pod whenever you want to build again.' },
    ],
    note: 'Roles can be swapped or added (mobile developer, UI/UX designer) at the published rate, with the fee adjusted to match. For customer-facing products we recommend Core or Scale, where a senior engineer leads the build day to day.',
  },

  battle: {
    title: 'Agencies sell you projects.',
    titleAccent: 'We embed a tech team in your company.',
    lead: "An outsourcing company quotes every build, bills every change and moves on at launch. A Build Pod is something new: a full tech team embedded in your organization, working as your own in-house engineering department for one fixed monthly fee. It builds whatever is on your list, to your heart's content, and it stays. And it costs less.",
    barLabel: 'What the same team of three engineers, a project manager and QA costs',
    bars: [
      { label: 'Hired in the US', amount: '$74,500', per: 'a month', note: '$894,000 a year in salaries and benefits', share: 62 },
      { label: 'Outsourcing agency', amount: '$37,400', per: 'a month', note: '$448,800 a year at estimated agency rates', share: 31 },
      { label: 'Zare Build Pod, Scale', amount: '$15,000', per: 'a month', note: '$180,000 a year, fixed fee, Discovery included', share: 12.5, zare: true },
    ],
    barLine: '80% less than hiring in the US. 60% less than a typical outsourcing agency.',
    tiles: [
      { title: 'Lower price, higher bar', body: "Senior-led from day one. Every engineer passes an eight-step vetting pipeline, and we pay at least 50% above Ethiopia's national average salary, so good people stay." },
      { title: 'Your working day', body: 'Addis Ababa is 7 to 8 hours ahead of US East and 1 to 2 hours from central Europe. India is 9.5 to 10.5 hours ahead, the Philippines 12 to 13.' },
      { title: 'Clear communication', body: 'English communication is assessed before anyone joins a pod. A Zare project manager runs the team and demos working software every two weeks.' },
      { title: 'We stay along', body: 'Launch is not goodbye. The same team keeps fixing, improving and building the next thing on your list.' },
    ],
    columns: ['Zare Build Pod', 'Outsourcing agency', 'US in-house team'],
    rows: [
      ['The model', 'A tech team embedded in your organization, for a fixed monthly fee. Build whatever is on your list', 'x An outside vendor: a quote and a contract for every project', 'Salaries, benefits and overhead'],
      ['Five-person team, per month', '$15,000 ($180,000 a year), fixed', 'About $37,400 ($448,800 a year)', 'About $74,500 ($894,000 a year)'],
      ['Who you get', 'Engineers, a project manager, a senior technical lead and QA', 'v A project team', 'One hire per role'],
      ['AI/ML expertise', 'Every engineer is a full stack forward deployed engineer with AI/ML expertise', 'Varies; often a premium', 'Hire a specialist'],
      ['Discovery', 'First 2 weeks, included in the fee', 'Varies; often billed separately', 'Yours to run'],
      ['Changing priorities', 'Every two weeks, with no new contract', 'x A change order and a new bill', 'v Any time'],
      ['After launch', 'The same team stays, fixing and building what is next', 'x The team moves on to its next client', 'v Stays'],
      ['Time zone', '7 to 8 hours ahead of US East; 1 to 2 hours from central Europe', 'India 9.5 to 10.5 hours ahead; Philippines 12 to 13', 'v Same'],
      ['Ownership', 'All code, designs, docs and accounts are yours', 'Depends on the contract', 'v Yours'],
      ['Management', 'A Zare project manager runs the team; no CTO needed', 'v Agency project manager', 'x You need an engineering lead'],
      ['When there is nothing to build', 'Step down to a Sustain maintenance plan', 'Contract ends', 'x Salaries continue'],
    ],
    footnote: 'How we got the numbers. US in-house: the US Bureau of Labor Statistics median salary for each role (May 2025: software developers $135,980, software QA analysts and testers $104,300; project management specialists $100,750, May 2024), plus benefits at the BLS employer cost ratio for private industry (wages are about 70% of total pay, June 2026). That is about $179,000 a year per person. These are national medians, before recruiting fees, equipment and office costs; senior engineers in major US tech cities cost more. Outsourcing agency: our estimate, the midpoint of published 2026 agency rates across India, the Philippines, Ukraine and Europe, at 160 hours a month. Time differences are against US Eastern time. Other columns describe typical providers; individual companies vary. Build Pods commit to working software every two weeks, not to fixed dates or business results.',
  } satisfies PodBattle,

  included: {
    title: 'What the monthly fee covers',
    included: [
      'A managed team: dedicated full stack forward deployed engineers with AI/ML expertise, a project manager and business analyst, a senior technical lead, and QA testing',
      'Building from scratch: web applications, internal tools, portals, automations and AI assistants',
      'Standard integrations with services that have documented, public APIs',
      'Two-week delivery cycles with demos, a shared communication channel and a monthly progress report',
      'Code review, testing, version control and documentation',
      'Deployment into your hosting accounts',
      'Fixes to defects in software the team built, within normal capacity',
      'All employment and workplace infrastructure for the team',
    ],
    separate: [
      'Hosting and cloud bills: in your name, paid by you directly',
      'Subscriptions, licenses, domains and app store accounts: yours, or billed at cost with no markup if we pay with your approval',
      'AI model and API usage: yours, or billed at cost with no markup',
      'Extra roles: added at the published rate',
      'Independent security testing and certification: quoted separately',
      'Response-time guarantees and after-hours support: through a Sustain plan',
    ],
  },

  ownership: {
    title: 'You own everything we build',
    items: [
      { icon: 'key', title: 'Ownership', body: 'You own the source code, designs, documentation, repository, hosting accounts and business data in full. Zare owns only the employment of the team.' },
      { icon: 'file', title: 'Terms', body: 'A 3-month minimum, then our standard 12-month term. Pods are billed monthly from the start. Discovery takes the first 2 weeks of your first month and is included in that fee. You can change tier, or move to a Sustain maintenance plan when there is no continuous build, by written agreement.' },
    ] satisfies IconItem[],
  },

  commitments: {
    eyebrow: 'Our commitments',
    title: 'Working software, every two weeks.',
    lead: 'We are accountable for working software that meets the acceptance criteria and engineering standards we agree with you. You decide what to build, and the business results of using it are yours.',
    do: [
      'Working software demonstrated every two weeks, tested against agreed acceptance criteria',
      'A roadmap with forecast dates, updated every cycle',
      'Engineering standards on everything we ship',
      'A stable, dedicated team, with replacement and handover managed by Zare',
    ],
    dont: [
      'Fixed delivery dates. Forecasts are estimates, because priorities change.',
      'Business results: adoption, sales, savings or market success.',
    ],
    note: 'Need a guaranteed scope, price and date? Ask us about our fixed-price Implementation Services.',
  },

  /** Same treatment as growth.faq. Final wording needs sign-off. */
  faq: [
    { q: 'What is a Build Pod?', a: 'A Build Pod is a fully managed tech team embedded in your company for one fixed monthly fee. It builds whatever is on your list, with a Zare project manager running the team, so you do not need a CTO.' },
    { q: 'How much does a Build Pod cost?', a: 'Starter is $4,000 a month, Core $8,000 and Scale $15,000. Discovery is included.' },
    { q: 'How is this different from hiring a software agency?', a: 'An agency quotes and contracts each project and moves on after launch. A Build Pod is your own team: priorities can change every two weeks without a new contract, and the same team stays after launch.' },
    { q: 'What is Discovery?', a: 'Discovery is the first 2 weeks of your first month, included in the fee. A Zare project manager and a senior engineer map how your business runs and give you a process map, a prioritized roadmap and effort estimates.' },
    { q: 'Who owns the code?', a: 'You do: all code, designs, documentation and accounts. We deploy into hosting accounts you own.' },
    { q: 'What happens when there is nothing new to build?', a: 'You move down to a Sustain maintenance plan, from $950 a month, and stop paying for a full team.' },
    { q: 'Does the team have AI experience?', a: 'Every full stack engineer is a forward deployed engineer with AI/ML expertise.' },
    { q: 'What are the terms?', a: 'A 3-month minimum, then our standard 12-month term. Pods are billed monthly from the start. Discovery takes the first 2 weeks of your first month and is included in that fee.' },
    { q: 'What have you built?', a: 'For example, Womentor Africa for the Mastercard Africa Growth Fund: a mentorship platform with rule-based and AI matching, live across multiple African markets, with 100+ active users within the first 2 months of the pilot.' },
  ] satisfies Faq[],

  cta: {
    title: 'Get your own tech team',
    body: 'Tell us what you want built. In 30 minutes we will tell you which pod fits and how the first two weeks of Discovery will run.',
  },
};
