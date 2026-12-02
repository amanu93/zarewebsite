import {
  IconBug, IconBuildingSkyscraper, IconCalendarDue, IconChartBar, IconClipboardList, IconCpu,
  IconHeartHandshake, IconMessageCircle, IconPalette, IconPhoneCall, IconPlugConnected, IconRocket,
  IconServer, IconSettings, IconSettingsAutomation, IconSpeakerphone, IconTrendingDown,
  IconTrendingUp, IconUserCheck, IconUsersPlus, IconWorld,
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
  growth: IconTrendingUp,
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
  ai: IconCpu,
  ux: IconPalette,
  qa: IconBug,
  ops: IconSettings,
  cs1: IconMessageCircle,
  da: IconChartBar,
  sales: IconPhoneCall,
  mkt: IconSpeakerphone,
  csm: IconHeartHandshake,
  gtm1: IconSettingsAutomation,
  gtm2: IconPlugConnected,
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
