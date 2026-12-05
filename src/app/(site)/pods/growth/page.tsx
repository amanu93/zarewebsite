import type { Metadata } from 'next';
import { IconCompass } from '@tabler/icons-react';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Section } from '@/components/layout/section';
import { Heading } from '@/components/typography/heading';
import { MonoLabel } from '@/components/typography/mono-label';
import { Reveal } from '@/components/motion/reveal';
import { panelSurface } from '@/components/content/surface';
import { siteUrl } from '@/constants';
import { growthPodsJsonLd } from '@/lib/seo';
import { growth } from '@/content/pods';
import { cn } from '@/lib/utils';

import {
  BattleChart,
  IconGrid,
  LogoStrip,
  MarkList,
  PodCta,
  PodFaq,
  PodHero,
  PodSectionHead,
  QuoteGrid,
  StepList,
} from '../_components/pod-parts';

const TITLE = 'Growth Pods: your own sales and marketing team';

export const metadata: Metadata = {
  title: TITLE,
  description: growth.metaDescription,
  alternates: { canonical: `${siteUrl}/pods/growth` },
  // The image comes from ./opengraph-image.tsx.
  openGraph: {
    title: TITLE,
    description: growth.metaDescription,
    url: `${siteUrl}/pods/growth`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: growth.metaDescription,
  },
};

/**
 * /pods/growth — a dedicated sales, marketing and automation team the client
 * directs. Embedded Teams, Business Operations.
 *
 * Every outcome figure on this page is a range confirmed in discovery. The
 * callout sits directly above the numbers so a reader scanning the rows meets
 * the condition before the figures, not in the footnote after them.
 */
export default function GrowthPodsPage() {
  const o = growth.outcomes;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(growthPodsJsonLd) }}
      />
      <Header />

      <main id="main" className="pt-header-h md:pt-header-h-md">
        <PodHero
          pod="growth"
          eyebrow={growth.eyebrow}
          title={growth.title}
          titleAccent={growth.titleAccent}
          intro={growth.intro}
          tiers={growth.tiers}
          note={growth.heroNote}
        />

        <LogoStrip label={growth.logos.label} logos={growth.logos.items} />

        <Section tone="paper" label={o.title}>
          <PodSectionHead eyebrow="Outcomes" title={o.title} lead={o.lead} />

          <div
            role="note"
            className="mt-10 flex items-start gap-4 border border-[var(--rule-color)] border-l-2 border-l-accent bg-accent/5 p-5 md:items-center md:p-6"
          >
            <IconCompass
              size={24}
              stroke={1.7}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[var(--accent-text)] md:mt-0"
            />
            <p className="text-body">
              <strong className="font-semibold text-on-light-strong">{o.callout.strong}</strong>{' '}
              {o.callout.rest}
            </p>
          </div>

          <div className="mt-8 border border-[var(--rule-color)]">
            {o.rows.map((row) => (
              <div
                key={row.label}
                className={cn(
                  'grid gap-x-6 gap-y-5 border-b border-[var(--rule-color)] px-5 py-6 last:border-b-0 sm:grid-cols-2 md:px-8 lg:grid-cols-4 lg:items-center',
                  row.highlight && 'border-l-2 border-l-accent bg-accent/5',
                )}
              >
                <p className="font-display text-body font-semibold text-on-light-strong sm:col-span-2 lg:col-span-1">
                  {row.label}
                </p>
                {row.values.map(([value, caption]) => (
                  <div key={caption}>
                    <span className="block whitespace-nowrap font-mono text-display-3 text-on-light-strong">
                      {value}
                    </span>
                    <MonoLabel muted className="mt-2 block">
                      {caption}
                    </MonoLabel>
                  </div>
                ))}
                {row.note ? (
                  <p className="text-body-sm text-[var(--muted-color)] lg:col-span-2">{row.note}</p>
                ) : null}
              </div>
            ))}
          </div>

          <Heading level={3} size="display-3" className="mt-20 max-w-[22em]">
            {o.engagement.title}
          </Heading>
          <p className="mt-4 max-w-[44em] text-body text-[var(--muted-color)]">
            {o.engagement.lead}
          </p>
          <div
            className="mt-8 overflow-x-auto border border-[var(--rule-color)]"
            role="region"
            aria-label={o.engagement.title}
            tabIndex={0}
          >
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr>
                  {o.engagement.columns.map((c) => (
                    <th
                      key={c}
                      scope="col"
                      className="border-b-2 border-on-light-strong px-5 py-4 md:px-6"
                    >
                      <MonoLabel muted>{c}</MonoLabel>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {o.engagement.rows.map(([metric, typical, target, qualifier]) => (
                  <tr key={metric} className="border-b border-[var(--rule-color)] last:border-b-0">
                    <th scope="row" className="px-5 py-4 text-body-sm font-semibold text-on-light-strong md:px-6">
                      {metric}
                    </th>
                    <td className="px-5 py-4 text-body-sm text-[var(--muted-color)] md:px-6">{typical}</td>
                    <td className="px-5 py-4 md:px-6">
                      <span className="font-display text-heading text-on-light-strong">{target}</span>
                      {qualifier ? (
                        <span className="ml-2 text-caption text-[var(--muted-color)]">{qualifier}</span>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-[60em] text-caption text-[var(--muted-color)]">{o.footnote}</p>
        </Section>

        <Section tone="mist" label={growth.split.title}>
          <PodSectionHead eyebrow="How it works" title={growth.split.title} lead={growth.split.lead} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {(
              [
                ['You', growth.split.you, 'check'],
                ['Zare', growth.split.zare, 'plus'],
              ] as const
            ).map(([who, items, mark]) => (
              <article key={who} className={cn(panelSurface, 'flex flex-col gap-6 p-7 md:p-8')}>
                <Heading level={3} size="heading" className="border-b border-[var(--rule-color)] pb-4">
                  {who}
                </Heading>
                <MarkList items={[...items]} mark={mark} />
              </article>
            ))}
          </div>
        </Section>

        <Section tone="paper" label={growth.pods.title}>
          <PodSectionHead eyebrow="The pods" title={growth.pods.title} lead={growth.pods.lead} />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {growth.pods.cards.map((card, i) => (
              <Reveal key={card.name} delay={i * 90}>
                <article
                  className={cn(
                    panelSurface,
                    'flex h-full flex-col gap-6 p-7 md:p-8',
                    card.featured && 'border-accent outline outline-1 outline-accent',
                  )}
                >
                  <div className="border-b border-[var(--rule-color)] pb-5">
                    <Heading level={3} size="display-3">
                      {card.name}
                    </Heading>
                    <p className="mt-2">
                      <span className="font-mono text-heading text-[var(--accent-text)]">{card.price}</span>{' '}
                      <span className="text-body-sm text-[var(--muted-color)]">per month</span>
                    </p>
                  </div>
                  <ul className="flex flex-col gap-5">
                    {card.roles.map(([role, work]) => (
                      <li key={role} className="border-l-2 border-accent/40 pl-4">
                        <p className="font-display text-body-sm font-semibold text-on-light-strong">{role}</p>
                        <p className="mt-1 text-body-sm text-[var(--muted-color)]">{work}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="mist" label={growth.included.title}>
          <PodSectionHead eyebrow="What's included" title={growth.included.title} />
          <IconGrid items={growth.included.items} />
          <p className="mt-10 max-w-[60em] text-caption text-[var(--muted-color)]">
            {growth.included.notIncluded}
          </p>
        </Section>

        <Section tone="paper" label={growth.start.title}>
          <PodSectionHead eyebrow="Getting started" title={growth.start.title} />
          <StepList steps={growth.start.steps} />
        </Section>

        <BattleChart battle={growth.battle} />

        <Section
          tone="deep"
          label={growth.clients.title}
          atmosphere="rings"
          atmosphereAnchors={['12% 82%', '26% 82%']}
        >
          <PodSectionHead eyebrow="Clients" title={growth.clients.title} lead={growth.clients.lead} />
          <QuoteGrid quotes={growth.clients.quotes} />
        </Section>

        <PodFaq
          title="Questions about Growth Pods"
          items={growth.faq}
        />

        <PodCta pod="growth" title={growth.cta.title} body={growth.cta.body} />
      </main>

      <Footer />
    </>
  );
}
