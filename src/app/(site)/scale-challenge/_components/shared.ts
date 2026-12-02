/**
 * Game-local signal colours (fast / caution / slow, saved / over). They carry
 * meaning the site palette has no token for, so they are applied as inline
 * styles rather than added to the design system.
 */
export const OK = '#34d399';
export const WARN = '#f5b458';
export const BAD = '#f47272';

/**
 * Start speed reads as a traffic light: within two weeks green, within three
 * amber, else red. Two weeks is the line because it is what Zare promises
 * ("up to 2 weeks"), so every embedded start time reads as fast.
 */
export function deployColor(days: number): string {
  return days <= 14 ? OK : days <= 21 ? WARN : BAD;
}

/** The page's filled button: the one primary action in a block. */
export const BTN_PRIMARY =
  'inline-flex h-12 items-center justify-center whitespace-nowrap rounded-md bg-accent px-7 text-[14.5px] font-bold ' +
  'text-accent-contrast no-underline transition-colors duration-200 hover:bg-accent-bright ' +
  'active:bg-accent motion-reduce:transition-none';

/** The outlined button, for the secondary action beside it. */
export const BTN_SECONDARY =
  'inline-flex h-12 items-center justify-center whitespace-nowrap rounded-md border border-[var(--rule-color)] px-7 ' +
  'text-[14.5px] font-semibold text-on-dark transition-colors duration-200 hover:border-accent ' +
  'active:bg-accent/[0.07] motion-reduce:transition-none';

export const TEXT_LINK =
  'inline-flex min-h-11 items-center font-mono text-caption text-[var(--accent-text)] ' +
  'hover:underline focus-visible:underline';
