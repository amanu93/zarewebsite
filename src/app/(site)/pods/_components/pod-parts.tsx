import Image from 'next/image';
import Link from 'next/link';
import {
  IconActivity,
  IconArrowsUpDown,
  IconBrowser,
  IconCalendarEvent,
  IconChartBar,
  IconCheck,
  IconCompass,
  IconDeviceDesktop,
  IconFileInvoice,
  IconFileText,
  IconKey,
  IconLayoutDashboard,
  IconLifebuoy,
  IconMessage,
  IconPlugConnected,
  IconPlus,
  IconRefresh,
  IconRocket,
  IconShieldCheck,
  IconSparkles,
  IconStack2,
  IconUserCheck,
  IconUsers,
  IconWorld,
  IconX,
} from '@tabler/icons-react';

import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { Heading } from '@/components/typography/heading';
import { Eyebrow } from '@/components/typography/eyebrow';
import { MonoLabel } from '@/components/typography/mono-label';
import { QuoteBlock } from '@/components/data/quote-block';
import { Reveal } from '@/components/motion/reveal';
import {
  highlightSurface,
  logoPlate,
  panelSurface,
} from '@/components/content/surface';
import { consultationLink } from '@/constants';
import {
  podPages,
  type Faq,
  type IconItem,
  type PodBattle,
  type PodLogo,
  type PodKey,
  type PodTier,
  type Step,
} from '@/content/pods';
import { cn } from '@/lib/utils';

/**
 * Building blocks shared by /pods/growth and /pods/build. Each is a piece of
 * the pods story, not a generic component: they own their structure and take
 * their copy from content/pods.ts.
 */

const ICONS = {
  activity: IconActivity,
  browser: IconBrowser,
  calendar: IconCalendarEvent,
  chart: IconChartBar,
  compass: IconCompass,
  desktop: IconDeviceDesktop,
  file: IconFileText,
  invoice: IconFileInvoice,
  key: IconKey,
  layout: IconLayoutDashboard,
  lifebuoy: IconLifebuoy,
  message: IconMessage,
  plug: IconPlugConnected,
  refresh: IconRefresh,
  rocket: IconRocket,
  shield: IconShieldCheck,
  sparkles: IconSparkles,
  stack: IconStack2,
  updown: IconArrowsUpDown,
  userCheck: IconUserCheck,
  users: IconUsers,
  world: IconWorld,
} as const;

export function PodIcon({ name }: { name: string }) {
  const Icon = ICONS[name as keyof typeof ICONS];
  if (!Icon) return null;
  return (
    <span
      aria-hidden="true"
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/10 text-[var(--accent-text)]"
    >
      <Icon size={22} stroke={1.7} />
    </span>
  );
}

/**
 * Moves between the two pod pages, like a light/dark toggle: the knob sits on
 * the side of the page you are on. Two real links, so it works without
 * JavaScript and reads as navigation to assistive tech.
 */
export function PodSwitch({ current }: { current: PodKey }) {
  const other: PodKey = current === 'growth' ? 'build' : 'growth';
  return (
    <nav
      aria-label="Switch between Growth Pods and Build Pods"
      className="flex flex-wrap items-center gap-3"
    >
      {(['growth', 'build'] as const).map((key, i) => (
        <span key={key} className="contents">
          {i === 1 ? (
            <Link
              href={podPages[other].href}
              aria-hidden="true"
              tabIndex={-1}
              className="flex h-[30px] w-14 items-center rounded-full border border-accent bg-accent/10 p-[3px] no-underline"
            >
              <span
                className={cn(
                  'h-5 w-5 rounded-full bg-accent-bright shadow-[0_0_12px_rgba(16,207,209,.55)] transition-transform duration-200',
                  current === 'build' && 'translate-x-[24px]',
                )}
              />
            </Link>
          ) : null}
          <Link
            href={podPages[key].href}
            aria-current={key === current ? 'page' : undefined}
            className={cn(
              'font-display text-body-sm font-semibold no-underline transition-colors hover:text-accent',
              key === current ? 'text-on-dark-strong' : 'text-on-dark-muted',
            )}
          >
            {podPages[key].name}
          </Link>
        </span>
      ))}
    </nav>
  );
}

export function PodHero({
  pod,
  eyebrow,
  title,
  titleAccent,
  intro,
  tiers,
  note,
}: {
  pod: PodKey;
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  tiers: PodTier[];
  note: string;
}) {
  return (
    <Section tone="ink" label={podPages[pod].name} atmosphere="rings">
      <PodSwitch current={pod} />
      <Eyebrow className="mt-14">{eyebrow}</Eyebrow>
      <Heading level={1} size="display-1" className="mt-6 max-w-[14em]">
        {title} <span className="text-accent-bright">{titleAccent}</span>
      </Heading>
      <p className="mt-6 max-w-[40em] text-body text-on-dark-muted">{intro}</p>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {tiers.map((t, i) => (
          <Reveal key={t.name} delay={i * 90}>
            <article
              className={cn(
                panelSurface,
                'flex h-full flex-col gap-2 border-t-2 border-t-accent p-7',
              )}
            >
              <MonoLabel className="text-[var(--accent-text)]">{t.name}</MonoLabel>
              <p className="mt-2 font-display text-display-3 text-on-dark-strong">
                {t.price}
              </p>
              <MonoLabel muted size="caption">
                {t.period}
              </MonoLabel>
              <p className="mt-4 border-t border-[var(--rule-color)] pt-4 text-body-sm text-on-dark">
                {t.summary}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 max-w-[52em] text-body-sm text-on-dark-muted">{note}</p>
    </Section>
  );
}

/** Head of a content section: eyebrow, heading, optional lead. */
export function PodSectionHead({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading level={2} className="mt-6 max-w-[18em]">
        {title}
      </Heading>
      {lead ? (
        <p className="mt-6 max-w-[44em] text-body text-[var(--muted-color)]">{lead}</p>
      ) : null}
    </div>
  );
}

export function IconGrid({
  items,
  columns = 3,
}: {
  items: IconItem[];
  columns?: 2 | 3;
}) {
  return (
    <div
      className={cn(
        'mt-12 grid gap-5 md:grid-cols-2',
        columns === 3 && 'lg:grid-cols-3',
      )}
    >
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 3) * 90}>
          <article className={cn(panelSurface, 'flex h-full flex-col gap-4 p-7')}>
            <PodIcon name={item.icon} />
            <Heading level={3} size="heading">
              {item.title}
            </Heading>
            <p className="text-body-sm text-[var(--muted-color)]">{item.body}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

const MARK = {
  check: IconCheck,
  cross: IconX,
  plus: IconPlus,
} as const;

export function MarkList({
  items,
  mark = 'check',
}: {
  items: string[];
  mark?: keyof typeof MARK;
}) {
  const Mark = MARK[mark];
  return (
    <ul className="flex flex-col gap-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body-sm">
          <Mark
            size={20}
            stroke={2}
            aria-hidden="true"
            className={cn(
              'mt-0.5 shrink-0',
              mark === 'cross'
                ? 'text-[var(--muted-color)]'
                : 'text-[var(--accent-text)]',
            )}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** A numbered timeline. Numbers are mono: they are sequence, not prose. */
export function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="mt-12 flex max-w-[56em] flex-col">
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="relative grid grid-cols-[44px_1fr] gap-x-5 pb-9 last:pb-0 md:grid-cols-[52px_1fr] md:gap-x-6"
        >
          {i < steps.length - 1 ? (
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[21.5px] top-11 w-px bg-[var(--rule-color)] md:left-[25.5px] md:top-[52px]"
            />
          ) : null}
          <MonoLabel className="relative grid h-11 w-11 place-items-center rounded-md border border-accent bg-[var(--color-surface-paper)] text-[var(--accent-text)] md:h-[52px] md:w-[52px]">
            {String(i + 1).padStart(2, '0')}
          </MonoLabel>
          <div className="pt-2">
            <Heading level={3} size="heading">
              {step.title}
            </Heading>
            <p className="mt-2 text-body-sm text-[var(--muted-color)]">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export interface PodQuote {
  text: string;
  attribution: string;
  context: string;
  source: string;
  logo: string;
}

/**
 * Client quotes with the client's mark on its white plate. The first quote
 * takes the view's one highlight surface, so the section must be dark.
 */
export function QuoteGrid({ quotes, wideFirst }: { quotes: PodQuote[]; wideFirst?: boolean }) {
  return (
    <div className="mt-14 grid gap-6 lg:grid-cols-2">
      {quotes.map((q, i) => (
        <Reveal
          key={q.attribution}
          delay={i * 90}
          className={cn(wideFirst && i === 0 && 'lg:col-span-2')}
        >
          <div
            className={cn(
              'flex h-full flex-col gap-6 p-6 md:p-8',
              i === 0 ? highlightSurface : panelSurface,
            )}
          >
            <span className={cn(logoPlate, 'inline-flex h-16 w-fit items-center px-4')}>
              <Image
                src={q.logo}
                alt={q.attribution}
                width={160}
                height={48}
                className="h-11 w-auto max-w-[180px] object-contain"
              />
            </span>
            <QuoteBlock
              quote={q.text}
              attribution={q.attribution}
              role={q.context}
              source={q.source}
            />
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/**
 * The client band directly under the masthead: the full client grid from the
 * Company Profile, on a light band so the white plates sit in the page rather
 * than on it. Every mark keeps its own colours on its plate.
 */
export function LogoStrip({ label, logos }: { label: string; logos: PodLogo[] }) {
  return (
    <section
      aria-label="Our clients"
      data-tone="mist"
      className="border-b border-[var(--rule-color)] bg-surface-mist py-10 text-on-light md:py-12"
    >
      <Container>
        <MonoLabel muted as="p" className="text-center">
          {label}
        </MonoLabel>
        <ul className="mt-7 grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-4 lg:grid-cols-8">
          {logos.map((logo, i) => (
            <li
              key={logo.name}
              className={cn(
                logoPlate,
                'flex h-[60px] items-center justify-center border border-[var(--rule-color)] p-2.5 md:h-20 md:p-3.5',
              )}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={160}
                height={60}
                loading={i < 8 ? undefined : 'lazy'}
                className="max-h-full w-auto max-w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function BattleCell({ text }: { text: string }) {
  const mark = text.startsWith('x ') ? 'cross' : text.startsWith('v ') ? 'check' : null;
  const Mark = mark === 'cross' ? IconX : IconCheck;
  return (
    <td className="border-b border-[var(--rule-color)] px-5 py-4 align-top text-body-sm text-on-dark-muted">
      <span className="flex items-start gap-2.5">
        {mark ? (
          <Mark
            size={mark === 'cross' ? 16 : 18}
            stroke={2.2}
            aria-hidden="true"
            className={cn('mt-1 shrink-0', mark === 'check' && 'text-accent')}
          />
        ) : null}
        <span>{mark ? text.slice(2) : text}</span>
      </span>
    </td>
  );
}

/**
 * How a pod compares: the price of the same team three ways, the four
 * advantages, then the row-by-row table. The Zare column is tinted, not
 * given the highlight surface, which a view may use only once.
 */
export function BattleChart({ battle }: { battle: PodBattle }) {
  const [zare, ...others] = battle.columns;
  return (
    <Section tone="navy" label="How we compare" atmosphere="quiet">
      <Eyebrow>How we compare</Eyebrow>
      <Heading level={2} className="mt-6 max-w-[17em]">
        {battle.title} <span className="text-accent-bright">{battle.titleAccent}</span>
      </Heading>
      <p className="mt-6 max-w-[46em] text-body text-on-dark-muted">{battle.lead}</p>

      <div className={cn(panelSurface, 'mt-14 bg-surface-ink/50 p-6 md:p-9')}>
        <MonoLabel muted>{battle.barLabel}</MonoLabel>
        <ul className="mt-7 flex flex-col gap-5">
          {battle.bars.map((bar) => (
            <li
              key={bar.label}
              className="grid items-center gap-x-6 gap-y-2 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]"
            >
              <span
                className={cn(
                  'font-display text-body-sm font-semibold',
                  bar.zare ? 'text-on-dark-strong' : 'text-on-dark',
                )}
              >
                {bar.label}
              </span>
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span
                  aria-hidden="true"
                  style={{ width: `${bar.share}%` }}
                  className={cn(
                    'block h-7 min-w-6 rounded-sm',
                    bar.zare ? 'bg-accent-bright' : 'bg-on-dark-muted/45',
                  )}
                />
                <span
                  className={cn(
                    'whitespace-nowrap font-mono text-[22px] font-medium',
                    bar.zare ? 'text-accent-bright' : 'text-on-dark-strong',
                  )}
                >
                  {bar.amount}{' '}
                  <span className="font-sans text-body-sm font-normal text-on-dark-muted">
                    {bar.per}
                  </span>
                </span>
                <span className="text-caption text-on-dark-muted">{bar.note}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-8 font-display text-heading text-on-dark-strong">{battle.barLine}</p>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {battle.tiles.map((tile, i) => (
          <Reveal key={tile.title} delay={i * 80}>
            <article className={cn(panelSurface, 'h-full border-t-2 border-t-accent p-6')}>
              <Heading level={3} size="heading">
                {tile.title}
              </Heading>
              <p className="mt-3 text-body-sm text-on-dark-muted">{tile.body}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div
        role="region"
        aria-label="Comparison table"
        tabIndex={0}
        className={cn(panelSurface, 'mt-14 overflow-x-auto')}
      >
        <table className="w-full min-w-[840px] border-collapse text-left">
          <thead>
            <tr>
              <th scope="col" className="w-[20%] border-b border-[var(--rule-color)] px-5 py-5">
                <MonoLabel muted>What you get</MonoLabel>
              </th>
              <th
                scope="col"
                className="w-[32%] border-x border-b-2 border-accent bg-accent/10 px-5 py-5 font-display text-body font-semibold text-on-dark-strong"
              >
                {zare}
              </th>
              {others.map((c) => (
                <th
                  key={c}
                  scope="col"
                  className="border-b border-[var(--rule-color)] px-5 py-5 font-display text-body-sm font-semibold text-on-dark-strong"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {battle.rows.map(([measure, ours, ...rest]) => (
              <tr key={measure}>
                <th
                  scope="row"
                  className="border-b border-[var(--rule-color)] px-5 py-4 align-top text-body-sm font-semibold text-on-dark-strong"
                >
                  {measure}
                </th>
                <td className="border-x border-b border-accent border-b-[var(--rule-color)] bg-accent/10 px-5 py-4 align-top text-body-sm text-on-dark-strong">
                  <span className="flex items-start gap-2.5">
                    <IconCheck
                      size={18}
                      stroke={2.2}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-accent-bright"
                    />
                    <span>{ours}</span>
                  </span>
                </td>
                {rest.map((text, i) => (
                  <BattleCell key={i} text={text} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 max-w-[72em] text-caption text-on-dark-muted">{battle.footnote}</p>
    </Section>
  );
}

/**
 * The page's questions, answered in plain view. Answer engines quote what is
 * in the HTML, so nothing here is collapsed; the same list feeds the page's
 * FAQPage JSON-LD and the Pods group on /faq.
 */
export function PodFaq({ items, title }: { items: Faq[]; title: string }) {
  return (
    <Section tone="paper" label={title}>
      <PodSectionHead eyebrow="FAQ" title={title} />
      <dl className="mt-12 grid max-w-[64em] gap-x-12 border-t border-[var(--rule-color)] md:grid-cols-2">
        {items.map((f) => (
          <div key={f.q} className="border-b border-[var(--rule-color)] py-6">
            <dt className="font-display text-heading font-semibold text-[var(--heading-color)]">
              {f.q}
            </dt>
            <dd className="mt-2 text-body-sm text-[var(--muted-color)]">{f.a}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/** Feature tags for a showcased build, closing with a muted "and more". */
export function FeaturePills({
  title,
  items,
  more,
}: {
  title: string;
  items: { icon: string; label: string }[];
  more: string;
}) {
  return (
    <div className="mt-14">
      <Heading level={3} size="heading">
        {title}
      </Heading>
      <ul className="mt-5 flex flex-wrap gap-2.5">
        {items.map((item) => {
          const Icon = ICONS[item.icon as keyof typeof ICONS];
          return (
            <li
              key={item.label}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--rule-color)] bg-surface-paper px-4 py-2 text-[15px] font-semibold text-on-light-strong"
            >
              {Icon ? (
                <Icon size={18} stroke={1.8} aria-hidden="true" className="shrink-0 text-[var(--accent-text)]" />
              ) : null}
              {item.label}
            </li>
          );
        })}
        <li className="inline-flex items-center rounded-full border border-dashed border-[var(--rule-color)] px-4 py-2 text-[15px] font-semibold text-[var(--muted-color)]">
          {more}
        </li>
      </ul>
    </div>
  );
}

/** The closing ask: book a call, or go to the other pod. */
export function PodCta({
  pod,
  title,
  body,
}: {
  pod: PodKey;
  title: string;
  body: string;
}) {
  const other = podPages[pod === 'growth' ? 'build' : 'growth'];
  return (
    <Section
      tone="ink"
      label="Book a call"
      atmosphere="rings"
      atmosphereAnchors={['84% 30%', '98% 30%']}
    >
      <Eyebrow>Next step</Eyebrow>
      <Heading level={2} size="display-1" className="mt-6 max-w-[12em]">
        {title}
      </Heading>
      <p className="mt-6 max-w-[38em] text-body text-on-dark-muted">{body}</p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href={consultationLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-md bg-accent px-6 text-[14.5px] font-bold text-accent-contrast no-underline transition-colors hover:bg-accent-bright"
        >
          <IconCalendarEvent size={18} stroke={1.9} aria-hidden="true" className="shrink-0" />
          Book a 30-minute call
        </a>
        <Link
          href="/contact"
          className="inline-flex h-12 items-center rounded-md border border-accent px-6 text-[14.5px] font-bold text-accent no-underline transition-colors hover:bg-accent/10"
        >
          Write to us
        </Link>
      </div>
      <p className="mt-8 text-body-sm text-on-dark-muted">
        Looking for a {other.kind.toLowerCase()} instead?{' '}
        <Link href={other.href} className="text-[var(--accent-text)] hover:underline">
          See {other.name}
        </Link>
        .
      </p>
    </Section>
  );
}
