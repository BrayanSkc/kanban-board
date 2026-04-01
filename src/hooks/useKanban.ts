import { useShallow } from 'zustand/react/shallow';
import { useKanbanStore } from '../stores/kanbanStore';

export function useKanban() {
  const state = useKanbanStore(useShallow(s => ({ columns: s.columns, cards: s.cards })));
  const moveCard = useKanbanStore(s => s.moveCard);
  const addCard = useKanbanStore(s => s.addCard);
  const updateCard = useKanbanStore(s => s.updateCard);
  const deleteCard = useKanbanStore(s => s.deleteCard);
  const addColumn = useKanbanStore(s => s.addColumn);
  const updateColumn = useKanbanStore(s => s.updateColumn);
  const deleteColumn = useKanbanStore(s => s.deleteColumn);

  return { state, moveCard, addCard, updateCard, deleteCard, addColumn, updateColumn, deleteColumn };
}
