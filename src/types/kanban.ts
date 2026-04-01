export type Priority = 'high' | 'medium' | 'low' | 'none';

export interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  tag?: string;
  columnId: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  color: string;
}

export interface KanbanState {
  columns: KanbanColumn[];
  cards: KanbanCard[];
}