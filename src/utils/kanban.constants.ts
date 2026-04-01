import type { Priority } from '../types/kanban';

export const PRIORITY_CONFIG: Record<Priority, { label: string; badgeClass: string }> = {
  high: { label: 'Alta', badgeClass: 'bg-amber-100 text-orange-800' },
  medium: { label: 'Media', badgeClass: 'bg-amber-100 text-amber-900' },
  low: { label: 'Baja', badgeClass: 'bg-emerald-100 text-emerald-800' },
  none: { label: 'Sin prioridad', badgeClass: 'bg-gray-100 text-gray-700' },
};

/** Valores hex alineados con la escala 500 de Tailwind (p. ej. blue-500, emerald-500). */
export const COLUMN_COLORS = [
  '#3B82F6',
  '#10B981',
  '#6B7280',
  '#F59E0B',
  '#EF4444',
  '#8B5CF6',
  '#EC4899',
  '#14B8A6',
] as const;
