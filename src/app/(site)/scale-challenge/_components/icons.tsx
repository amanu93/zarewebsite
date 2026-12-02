import {
  IconBrowser, IconBug, IconBuildingSkyscraper, IconCalendarDue, IconChartBar, IconClipboardList,
  IconHeadset, IconMessageCircle, IconPalette, IconRocket, IconSchool, IconServer, IconSettings,
  IconTrendingDown, IconUserCheck, IconUsersPlus, IconWorld,
  type Icon,
} from '@tabler/icons-react';

import type { MissionIcon, RoleKey, Source } from '@/content/scale-challenge';

/**
 * The game's icons, at the site's spec: Tabler line icons, stroke 1.9, drawn
 * in the colour of the thing they label. Kept here rather than in the content
 * module so that file stays plain data. Every icon is decorative (the label
 * beside it carries the meaning), so GameIcon hides it from assistive tech.
 */
export const MISSION_ICONS: Record<MissionIcon, Icon> = {
  rocket: IconRocket,
  support: IconHeadset,
  expand: IconWorld,
};

export const SOURCE_ICONS: Record<Source['key'], Icon> = {
  local: IconUserCheck,
  out: IconBuildingSkyscraper,
  emb: IconUsersPlus,
};

export const ROLE_ICONS: Record<RoleKey, Icon> = {
  pm: IconClipboardList,
  be: IconServer,
  fe: IconBrowser,
  ux: IconPalette,
  qa: IconBug,
  ops: IconSettings,
  sl: IconHeadset,
  cs1: IconMessageCircle,
  cs2: IconMessageCircle,
  da: IconChartBar,
  qt: IconSchool,
};

/** Indexes match EVENTS. */
export const EVENT_ICONS: Icon[] = [IconTrendingDown, IconCalendarDue];

export function GameIcon({
  icon: Glyph,
  size = 18,
  className,
  color,
}: {
  icon: Icon;
  size?: number;
  className?: string;
  color?: string;
}) {
  return (
    <Glyph
      size={size}
      stroke={1.9}
      aria-hidden="true"
      className={className ? `shrink-0 ${className}` : 'shrink-0'}
      style={color ? { color } : undefined}
    />
  );
}
