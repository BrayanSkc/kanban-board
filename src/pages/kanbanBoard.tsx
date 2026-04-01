import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  type DragStartEvent,
  type DragOverEvent,
  type DragEndEvent,
} from '@dnd-kit/core';
import { useKanban } from '../hooks/useKanban';
import { KanbanColumnView, KanbanCardItem, CardModal, ColumnModal } from '../components/kanban';
import { Button } from '../components/ui/Button';
import type { KanbanCard, KanbanColumn } from '../types/kanban';
import { toast } from 'react-toastify';
import { kanbanToastText } from '../utils/kanbanToasts';

type ModalState =
  | { type: 'addCard'; columnId?: string }
  | { type: 'editCard'; card: KanbanCard }
  | { type: 'addColumn' }
  | { type: 'editColumn'; column: KanbanColumn }
  | null;

const DEFAULT_TITLE = 'ARKHO KANBAN';

export function KanbanBoard() {
  const { state, moveCard, addCard, updateCard, deleteCard, addColumn, updateColumn, deleteColumn } = useKanban();
  const [modal, setModal] = useState<ModalState>(null);
  const [activeCard, setActiveCard] = useState<KanbanCard | null>(null);
  const [overColumnId, setOverColumnId] = useState<string | null>(null);
  const [boardTitle, setBoardTitle] = useState(DEFAULT_TITLE);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function onDragStart({ active }: DragStartEvent) {
    const card = state.cards.find(c => c.id === active.id);
    if (card) setActiveCard(card);
  }

  function onDragOver({ over }: DragOverEvent) {
    if (!over) {
      setOverColumnId(null);
      return;
    }
    const overCol = state.columns.find(c => c.id === over.id);
    if (overCol) {
      setOverColumnId(overCol.id);
      return;
    }
    const overCard = state.cards.find(c => c.id === over.id);
    if (overCard) {
      setOverColumnId(overCard.columnId);
      return;
    }
    setOverColumnId(null);
  }

  function onDragEnd({ active, over }: DragEndEvent) {
    setActiveCard(null);
    setOverColumnId(null);
    if (!over) return;

    const card = state.cards.find(c => c.id === active.id);
    if (!card) return;

    const overCol = state.columns.find(c => c.id === over.id);
    if (overCol) {
      moveCard(card.id, overCol.id);
      return;
    }

    const overCard = state.cards.find(c => c.id === over.id);
    if (overCard) {
      moveCard(card.id, overCard.columnId, overCard.id);
    }
  }

  return (
    <div className="kb-page flex min-h-dvh flex-col">
      <div className="kb-toolbar flex flex-wrap items-center gap-2 px-3 py-2.5 sm:gap-2.5 sm:px-4 sm:py-3">
        <input
          value={boardTitle.length === 0 ? DEFAULT_TITLE : boardTitle}
          maxLength={20}
          onChange={e => setBoardTitle(e.target.value)}
          className="min-w-0 flex-1 basis-[min(100%,140px)] border-none bg-transparent text-2xl font-bold text-gray-900 outline-none"
        />
        <div className="flex shrink-0 flex-wrap gap-2">
          <Button
            variant="primary"
            onClick={() => setModal({ type: 'addCard' })}
            disabled={state.columns.length === 0}
          >
            + Tarea
          </Button>
          <Button variant="secondary" onClick={() => setModal({ type: 'addColumn' })}>
            + Columna
          </Button>
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={onDragStart}
          onDragOver={onDragOver}
          onDragEnd={onDragEnd}
        >
          <div className="kb-board-scroll">
            {state.columns.map(col => {
              const colCards = state.cards.filter(c => c.columnId === col.id);
              return (
                <KanbanColumnView
                  key={col.id}
                  column={col}
                  cards={colCards}
                  isOver={overColumnId === col.id}
                  onAddCard={() => setModal({ type: 'addCard', columnId: col.id })}
                  onEditCard={card => setModal({ type: 'editCard', card })}
                  onEditColumn={() => setModal({ type: 'editColumn', column: col })}
                  onDeleteColumn={() => {
                    if (colCards.length > 0) {
                      toast.error(kanbanToastText.columnNotEmpty());
                      return;
                    }
                    deleteColumn(col.id);
                  }}
                />
              );
            })}

            <Button
              variant="dashed"
              onClick={() => setModal({ type: 'addColumn' })}
              className="min-w-[min(200px,calc(100vw-48px))] max-w-[min(200px,calc(100vw-48px))] shrink-0 self-start rounded-xl px-3.5 py-2.5 text-sm"
            >
              + Nueva columna
            </Button>
          </div>

          <DragOverlay>
            {activeCard ? (
              <div className="rotate-2 opacity-90">
                <KanbanCardItem card={activeCard} onEdit={() => {}} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {modal?.type === 'addCard' && (
        <CardModal
          columns={state.columns}
          defaultColumnId={modal.columnId}
          onSave={addCard}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.type === 'editCard' && (
        <CardModal
          card={modal.card}
          columns={state.columns}
          onSave={data => updateCard(modal.card.id, data)}
          onDelete={() => {
            deleteCard(modal.card.id);
            setModal(null);
          }}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.type === 'addColumn' && <ColumnModal onSave={addColumn} onClose={() => setModal(null)} />}
      {modal?.type === 'editColumn' && (
        <ColumnModal
          column={modal.column}
          onSave={data => updateColumn(modal.column.id, data)}
          onDelete={() => {
            deleteColumn(modal.column.id);
            setModal(null);
          }}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
