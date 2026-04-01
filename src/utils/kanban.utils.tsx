import type { Priority } from '../types/kanban';
import { PRIORITY_CONFIG } from './kanban.constants';

interface PriorityBadgeProps {
  priority: Priority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const cfg = PRIORITY_CONFIG[priority];
  return (
    <span className={`inline-block rounded-full px-2 py-px text-[10px] font-semibold ${cfg.badgeClass}`}>
      {cfg.label}
    </span>
  );
}
