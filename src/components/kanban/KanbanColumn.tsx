import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { KanbanColumn, KanbanCard } from '../../types/kanban';
import { Button } from '../ui/Button';
import { KanbanCardItem } from './KanbanCardItem';

interface KanbanColumnProps {
  column: KanbanColumn;
  cards: KanbanCard[];
  isOver: boolean;
  onAddCard: () => void;
  onEditCard: (card: KanbanCard) => void;
  onEditColumn: () => void;
  onDeleteColumn: () => void;
}

export function KanbanColumnView({
  column,
  cards,
  isOver,
  onAddCard,
  onEditCard,
  onEditColumn,
  onDeleteColumn,
}: KanbanColumnProps) {
  const { setNodeRef } = useDroppable({ id: column.id, data: { type: 'column', column } });

  return (
    <div
      className={`flex w-[min(256px,calc(100vw-48px))] shrink-0 flex-col rounded-xl transition-[border-color,background-color] duration-150 ${
        isOver ? 'border-2 border-solid' : 'border border-gray-200'
      } bg-gray-50`}
      style={
        isOver
          ? {
              borderColor: column.color,
              backgroundColor: `${column.color}14`,
            }
          : undefined
      }
    >
      <div className="flex items-center gap-2 px-3 pb-2 pt-3">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: column.color }}
          aria-hidden
        />
        <span className="flex-1 text-sm font-semibold text-gray-900">{column.title}</span>
        <span className="shrink-0 rounded-full border border-gray-200 bg-white px-2 py-px text-xs text-gray-500">
          {cards.length}
        </span>
        <Button
          variant="outline"
          className="rounded border-0 bg-transparent p-0.5 px-1 text-xs leading-none text-gray-400"
          onClick={onEditColumn}
          title="Editar columna"
          aria-label="Editar columna"
        >
          ✎
        </Button>
        <Button
          variant="outline"
          className="rounded border-0 bg-transparent p-0.5 px-1 text-xs leading-none text-gray-400"
          onClick={onDeleteColumn}
          title="Eliminar columna"
          aria-label="Eliminar columna"
        >
          ✕
        </Button>
      </div>

      <div ref={setNodeRef} className="flex min-h-12 flex-1 flex-col gap-2 px-2.5 pb-2.5">
        <SortableContext items={cards.map(c => c.id)} strategy={verticalListSortingStrategy}>
          {cards.map(card => (
            <KanbanCardItem key={card.id} card={card} onEdit={onEditCard} />
          ))}
        </SortableContext>
      </div>

      <Button variant="dashed" onClick={onAddCard} className="mx-2.5 mb-2.5 rounded-lg p-2 text-xs">
        + Añadir tarea
      </Button>
    </div>
  );
}
