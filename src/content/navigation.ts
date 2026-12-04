/**
 * The header's information architecture. Single source for both the desktop
 * panel system and the mobile accordion.
 *
 * Every subtitle here is verbatim copy that already exists elsewhere in the
 * repo (imported where a stable export exists, duplicated with a pointer
 * where the source is page JSX). The navigation may anticipate the future —
 * the service items deliberately live behind one `href` each so a dedicated
 * detail page can replace an anchor without touching the header — but it
 * never claims a destination that does not exist.
 *
 * Two panel groups — the offering (What we do) and the entity (Company) —
 * then a PLAIN LINK, Work: the proof needs one click, not a submenu. The bar
 * ends in two asks: book a call, and 'Build with Zare'. See the 2026-08-15
 * header audit for the panel reasoning, and NAV_CALL / NAV_CTA below for the
 * copy. The Scale Challenge is reached from the footer.
 */

import { consultationLink } from '@/constants';
import { servicePaths } from '@/content/services';
import { ABOUT_KICKER } from '@/content/about';
import { RESPONSE_PROMISE } from '@/content/contact';
import { build, growth, podPages } from '@/content/pods';

export interface NavItem {
  title: string;
  subtitle: string;
  href: string;
  /** Renders with the site's single highlight treatment — reserve for the
   *  one genuinely distinctive destination per panel. */
  cta?: boolean;
}

export interface NavGroup {
  key: 'what' | 'work' | 'company';
  label: string;
  /** Mono eyebrow line inside the panel. */
  intro: string;
  items: NavItem[];
  /** Optional emphasized row at the panel's foot. */
  featured?: NavItem;
}

const clip = (s: string, n: number) =>
  s.length > n ? s.slice(0, s.lastIndexOf(' ', n)).replace(/[,;:]$/, '') + '…' : s;

/** The two engines from services.ts, plus the two homepage sections that
 *  answer the questions a buyer asks next. Anchor hrefs are honest: no
 *  dedicated service pages exist yet; when they do, only this file changes. */
const whatWeDo: NavGroup = {
  key: 'what',
  label: 'What we do',
  intro: 'Two engines, one firm',
  items: [
    ...servicePaths.map((p) => ({
      title: p.name,
      subtitle: p.headline,
      href: `/#${p.id}`,
    })),
    // The two packaged offers. Subtitles are the pages' own headlines.
    {
      title: podPages.build.name,
      subtitle: `${build.title} ${build.titleAccent}`,
      href: podPages.build.href,
    },
    {
      title: podPages.growth.name,
      subtitle: `${growth.title} ${growth.titleAccent}`,
      href: podPages.growth.href,
    },
    {
      title: 'How we work',
      // services.ts embedded definition, the sentence that defines the model.
      subtitle: 'Your Slack, your standups, your codebase, your roadmap.',
      // The delivery story lives in #how-we-deliver (three tracks, the
      // seven-week timeline); #working-model is the timezone band.
      href: '/#how-we-deliver',
    },
    {
      title: 'Security & IP',
      // security.ts lead + the delivery diagram's contract line.
      subtitle: 'Contracts under Delaware law. Full IP assignment.',
      href: '/#security',
    },
  ],
};

const company: NavGroup = {
  key: 'company',
  label: 'Company',
  intro: 'Delaware · Addis Ababa',
  items: [
    {
      title: 'About',
      subtitle: clip(ABOUT_KICKER, 72),
      href: '/about',
    },
    {
      title: 'Careers',
      // careers/page.tsx hero copy, trimmed.
      subtitle: 'Engineers, designers, and operators in Addis Ababa.',
      href: '/careers',
    },
    {
      title: 'FAQs',
      // faq/page.tsx h1.
      subtitle: 'The questions worth asking first.',
      href: '/faq',
    },
    { title: 'Contact', subtitle: RESPONSE_PROMISE, href: '/contact' },
  ],
};

export const navGroups: NavGroup[] = [whatWeDo, company];

/** The proof, one click away — no panel. Sits after the groups. */
export const NAV_WORK = {
  key: 'work',
  label: 'Work',
  href: '/work',
} as const;

/** Booking a call — the OUTLINED half of the header's button pair. The
 *  lighter ask: thirty minutes with a person, no form. It opens the same
 *  scheduler as the contact page's 'Book a call', in a new tab. */
export const NAV_CALL: { label: string; href: string } = {
  label: 'Book a call',
  href: consultationLink,
};

/** The commercial ask, and the FILLED half of the pair — the first call
 *  to action carries the weight. 'Build with Zare' rather than 'Contact'
 *  because the button should name the outcome, not the form. */
export const NAV_CTA: { label: string; href: string } = {
  label: 'Build with Zare',
  href: '/contact',
};
