import type { Metadata } from 'next';
import Image from 'next/image';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Section } from '@/components/layout/section';
import { Heading } from '@/components/typography/heading';
import { Eyebrow } from '@/components/typography/eyebrow';
import { MonoLabel } from '@/components/typography/mono-label';
import { Reveal } from '@/components/motion/reveal';
import { logoPlate, panelSurface } from '@/components/content/surface';
import { siteUrl } from '@/constants';
import { buildPodsJsonLd } from '@/lib/seo';
import { build } from '@/content/pods';
import { getCase } from '@/content/work';
import { cn } from '@/lib/utils';

import { CaseScreenshot } from '../../work/_components/case-screenshot';
import {
  BattleChart,
  FeaturePills,
  IconGrid,
  LogoStrip,
  MarkList,
  PodCta,
  PodFaq,
  PodHero,
  PodIcon,
  PodSectionHead,
  QuoteGrid,
  StepList,
} from '../_components/pod-parts';

const TITLE = 'Build Pods: a tech team embedded in your company';

export const metadata: Metadata = {
  title: TITLE,
  description: build.metaDescription,
  alternates: { canonical: `${siteUrl}/pods/build` },
  // The image comes from ./opengraph-image.tsx.
  openGraph: {
    title: TITLE,
    description: build.metaDescription,
    url: `${siteUrl}/pods/build`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: build.metaDescription,
  },
};

/**
 * /pods/build — a fully managed software team on a fixed monthly fee.
 * Technology & AI.
 *
 * The argument runs before/after: an agency contract per build, against a
 * team of your own that stays after launch. The proof is the Womentor build,
 * drawn from the published case in content/work.ts so the screenshots and
 * captions cannot drift from /work.
 */
export default function BuildPodsPage() {
  const womentor = getCase(build.showcase.caseSlug);
  const shots = build.showcase.shots
    .map((i) => womentor?.images?.[i])
    .filter((s) => s !== undefined);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPodsJsonLd) }}
      />
      <Header />

      <main id="main" className="pt-header-h md:pt-header-h-md">
        <PodHero
          pod="build"
          eyebrow={build.eyebrow}
          title={build.title}
          titleAccent={build.titleAccent}
          intro={build.intro}
          tiers={build.tiers}
          note={build.heroNote}
        />

        <LogoStrip label={build.logos.label} logos={build.logos.items} />

        <Section tone="paper" label={build.shift.title}>
          <PodSectionHead eyebrow="The shift" title={build.shift.title} lead={build.shift.lead} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <article className={cn(panelSurface, 'flex flex-col gap-6 p-7 md:p-8')}>
              <Heading level={3} size="heading" className="border-b border-[var(--rule-color)] pb-4">
                {build.shift.before.title}
              </Heading>
              <MarkList items={build.shift.before.items} mark="cross" />
            </article>
            <article
              className={cn(
                panelSurface,
                'flex flex-col gap-6 border-accent p-7 outline outline-1 outline-accent md:p-8',
              )}
            >
              <Heading
                level={3}
                size="heading"
                className="border-b border-[var(--rule-color)] pb-4 text-[var(--accent-text)]"
              >
                {build.shift.after.title}
              </Heading>
              <MarkList items={build.shift.after.items} />
            </article>
          </div>
        </Section>

        <Section tone="mist" label={build.canBuild.title}>
          <PodSectionHead
            eyebrow="What you can build"
            title={build.canBuild.title}
            lead={build.canBuild.lead}
          />
          <IconGrid items={build.canBuild.items} />
          <p className="mt-10 max-w-[56em] text-body-sm text-[var(--muted-color)]">
            {build.canBuild.note}
          </p>
        </Section>

        <Section tone="paper" label={build.how.title}>
          <PodSectionHead eyebrow="How it works" title={build.how.title} />
          <StepList steps={build.how.steps} />
        </Section>

        <Section tone="navy" label={build.clients.title} atmosphere="quiet">
          <PodSectionHead eyebrow="Clients" title={build.clients.title} lead={build.clients.lead} />
          <QuoteGrid quotes={build.clients.quotes} wideFirst />
        </Section>

        <Section tone="paper" label={build.showcase.title}>
          <PodSectionHead
            eyebrow={build.showcase.eyebrow}
            title={build.showcase.title}
            lead={build.showcase.lead}
          />
          <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2">
            {shots.map((shot, i) => (
              <Reveal key={shot.alt} variant="clip" delay={(i % 2) * 90}>
                <figure>
                  <CaseScreenshot shot={shot} sizes="(min-width: 768px) 50vw, 100vw" />
                  <figcaption className="mt-3 text-caption text-[var(--muted-color)]">
                    {shot.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <FeaturePills
            title={build.showcase.platformFeatures.title}
            items={build.showcase.platformFeatures.items}
            more={build.showcase.platformFeatures.more}
          />
          <IconGrid items={build.showcase.facts} />

          <div className="mt-20">
            <Heading level={3} size="display-3">
              {build.showcase.more.title}
            </Heading>
            <p className="mt-4 max-w-[44em] text-body text-[var(--muted-color)]">
              {build.showcase.more.lead}
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {build.showcase.more.projects.map((p, i) => (
                <Reveal key={p.name} delay={(i % 3) * 90}>
                  <article className={cn(panelSurface, 'flex h-full flex-col gap-3 p-7')}>
                    <span className={cn(logoPlate, 'mb-3 inline-flex h-14 w-fit items-center px-3')}>
                      <Image
                        src={p.logo}
                        alt={p.name}
                        width={140}
                        height={40}
                        className="h-9 w-auto max-w-[150px] object-contain"
                      />
                    </span>
                    <MonoLabel muted>{p.tag}</MonoLabel>
                    <Heading level={4} size="heading">
                      {p.name}{' '}
                      <span className="text-body-sm font-normal text-[var(--muted-color)]">
                        · {p.place}
                      </span>
                    </Heading>
                    <p className="text-body-sm text-[var(--muted-color)]">{p.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section
          tone="deep"
          label={build.afterLaunch.title}
          atmosphere="rings"
          atmosphereAnchors={['86% 76%', '100% 76%']}
        >
          <PodSectionHead
            eyebrow={build.afterLaunch.eyebrow}
            title={build.afterLaunch.title}
            lead={build.afterLaunch.lead}
          />
          <IconGrid items={build.afterLaunch.items} />
        </Section>

        <Section tone="paper" label={build.pricing.title}>
          <PodSectionHead eyebrow="Pricing" title={build.pricing.title} lead={build.pricing.lead} />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {build.pricing.cards.map((card, i) => (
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
                    <p className="mt-3 text-body-sm text-[var(--muted-color)]">{card.best}</p>
                  </div>
                  <MarkList items={card.team} />
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {build.pricing.extras.map((x) => (
              <article key={x.title} className={cn(panelSurface, 'flex flex-col gap-4 p-7')}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="flex items-center gap-4">
                    <PodIcon name={x.icon} />
                    <Heading level={3} size="heading">
                      {x.title}
                    </Heading>
                  </span>
                  <MonoLabel className="text-[var(--accent-text)]">{x.tag}</MonoLabel>
                </div>
                <p className="text-body-sm text-[var(--muted-color)]">{x.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-[56em] text-caption text-[var(--muted-color)]">{build.pricing.note}</p>
        </Section>

        <Section tone="mist" label={build.included.title}>
          <PodSectionHead eyebrow="What's included" title={build.included.title} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <article className={cn(panelSurface, 'flex flex-col gap-6 p-7 md:p-8')}>
              <Heading level={3} size="heading" className="border-b border-[var(--rule-color)] pb-4">
                Included
              </Heading>
              <MarkList items={build.included.included} />
            </article>
            <article className={cn(panelSurface, 'flex flex-col gap-6 p-7 md:p-8')}>
              <Heading level={3} size="heading" className="border-b border-[var(--rule-color)] pb-4">
                Priced separately
              </Heading>
              <MarkList items={build.included.separate} mark="plus" />
            </article>
          </div>
        </Section>

        <Section tone="paper" label={build.ownership.title}>
          <PodSectionHead eyebrow="Ownership and terms" title={build.ownership.title} />
          <IconGrid items={build.ownership.items} columns={2} />
        </Section>

        <Section
          tone="deep"
          label={build.commitments.title}
          atmosphere="rings"
          atmosphereAnchors={['10% 20%', '24% 20%']}
        >
          <Eyebrow>{build.commitments.eyebrow}</Eyebrow>
          <Heading level={2} className="mt-6 max-w-[18em]">
            {build.commitments.title}
          </Heading>
          <p className="mt-6 max-w-[44em] text-body text-on-dark-muted">{build.commitments.lead}</p>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <article className={cn(panelSurface, 'flex flex-col gap-6 p-7 md:p-8')}>
              <Heading level={3} size="heading">
                We commit to
              </Heading>
              <MarkList items={build.commitments.do} />
            </article>
            <article className={cn(panelSurface, 'flex flex-col gap-6 p-7 md:p-8')}>
              <Heading level={3} size="heading">
                We do not commit to
              </Heading>
              <MarkList items={build.commitments.dont} mark="cross" />
            </article>
          </div>
          <p className="mt-8 text-body-sm text-on-dark-muted">{build.commitments.note}</p>
        </Section>

        <BattleChart battle={build.battle} />

        <PodFaq
          title="Questions about Build Pods"
          items={build.faq}
        />

        <PodCta pod="build" title={build.cta.title} body={build.cta.body} />
      </main>

      <Footer />
    </>
  );
}
