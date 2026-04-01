import type { CSSProperties } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { KanbanCard } from '../../types/kanban';
import { PriorityBadge } from '../../utils/kanban.utils';
import { Button } from '../ui/Button';

const CARD_UNIFORM_HEIGHT_CLASS = 'min-h-[200px] max-h-[200px]';

interface KanbanCardItemProps {
  card: KanbanCard;
  onEdit: (card: KanbanCard) => void;
}

export function KanbanCardItem({ card, onEdit }: KanbanCardItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
    data: { type: 'card', card },
  });

  const dndStyle: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={dndStyle}
      className={`box-border flex ${CARD_UNIFORM_HEIGHT_CLASS} select-none flex-col rounded-lg border border-gray-200 bg-white p-2.5 ${
        isDragging ? 'cursor-grabbing shadow-md' : 'cursor-grab shadow-sm'
      }`}
      {...attributes}
      {...listeners}
    >
      <div className="mb-1.5 min-h-0 flex-1 touch-pan-y overflow-y-auto overflow-x-hidden overscroll-contain">
        <div className="mb-1.5">
          <PriorityBadge priority={card.priority} />
        </div>

        <p
          className={`break-words text-sm font-medium leading-snug text-gray-900 ${card.description ? 'mb-1' : ''}`}
        >
          {card.title}
        </p>

        {card.description && (
          <p className="break-words text-xs leading-normal text-gray-500">{card.description}</p>
        )}
      </div>

      <div className="mt-auto flex shrink-0 items-center justify-between border-t border-gray-100 pt-2">
        {card.tag ? (
          <span
            className="max-w-[70%] truncate rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-[10px] text-gray-500"
            title={card.tag}
          >
            {card.tag}
          </span>
        ) : (
          <span />
        )}

        <Button
          variant="outline"
          className="shrink-0 rounded-md px-2 py-0.5 text-xs leading-snug text-gray-400"
          onClick={e => {
            e.stopPropagation();
            onEdit(card);
          }}
          onPointerDown={e => e.stopPropagation()}
          title="Editar tarea"
          aria-label="Editar tarea"
        >
          ✎
        </Button>
      </div>
    </div>
  );
}
