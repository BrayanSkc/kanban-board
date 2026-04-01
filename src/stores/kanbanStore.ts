import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { KanbanState, KanbanCard, KanbanColumn } from '../types/kanban';
import { toast } from 'react-toastify';
import { kanbanToastText } from '../utils/kanbanToasts';

export const INITIAL_KANBAN_STATE: KanbanState = {
  columns: [
    { id: 'col-1', title: 'Por hacer', color: '#6B7280' },
    { id: 'col-2', title: 'En progreso', color: '#3B82F6' },
    { id: 'col-3', title: 'En revisión', color: '#F59E0B' },
    { id: 'col-4', title: 'Hecho', color: '#10B981' },
  ],
  cards: [
    {
      id: 'card-1',
      columnId: 'col-1',
      title: 'Validar formulario de registro',
      description: 'Mostrar mensajes claros cuando falten campos, el email sea inválido o la contraseña no cumpla requisitos.',
      priority: 'high',
      tag: 'Frontend',
    },
    {
      id: 'card-2',
      columnId: 'col-1',
      title: 'Optimizar consultas de usuarios',
      description: 'Reducir tiempos de carga en el dashboard revisando queries y agregando índices si es necesario.',
      priority: 'medium',
      tag: 'Backend',
    },
    {
      id: 'card-3',
      columnId: 'col-1',
      title: 'Agregar loader en el login',
      description: 'Mostrar indicador de carga mientras se valida el usuario para evitar múltiples envíos.',
      priority: 'low',
      tag: 'Frontend',
    },
    {
      id: 'card-4',
      columnId: 'col-2',
      title: 'Integrar API de autenticación',
      description: 'Conectar formularios de login y registro con el backend y manejar errores de respuesta.',
      priority: 'high',
      tag: 'Backend',
    },
    {
      id: 'card-5',
      columnId: 'col-2',
      title: 'Corregir bug al eliminar tareas',
      description: 'El estado no se actualiza correctamente después de eliminar una tarea sin recargar la página.',
      priority: 'high',
      tag: 'Bug',
    },
    {
      id: 'card-6',
      columnId: 'col-3',
      title: 'Refactorizar componente de tarjetas',
      description: 'Separar lógica de negocio de la UI y simplificar props para mejorar mantenibilidad.',
      priority: 'medium',
      tag: 'Frontend',
    },
    {
      id: 'card-7',
      columnId: 'col-3',
      title: 'Probar flujo de recuperación de contraseña',
      description: 'Validar envío de correo, enlace de recuperación y actualización de contraseña.',
      priority: 'medium',
      tag: 'QA',
    },
    {
      id: 'card-8',
      columnId: 'col-4',
      title: 'Configurar entorno de desarrollo',
      description: 'Inicializar proyecto, instalar dependencias y definir variables de entorno.',
      priority: 'none',
      tag: 'DevOps',
    },
    {
      id: 'card-9',
      columnId: 'col-4',
      title: 'Diseño inicial del dashboard',
      description: 'Crear layout base con sidebar, header y estructura responsive.',
      priority: 'low',
      tag: 'Diseño',
    },
  ],
};

type KanbanActions = {
  moveCard: (cardId: string, newColumnId: string, overId?: string) => void;
  addCard: (data: Omit<KanbanCard, 'id'>) => void;
  updateCard: (cardId: string, data: Partial<KanbanCard>) => void;
  deleteCard: (cardId: string) => void;
  addColumn: (data: Omit<KanbanColumn, 'id'>) => void;
  updateColumn: (colId: string, data: Partial<KanbanColumn>) => void;
  deleteColumn: (colId: string) => void;
};

export type KanbanStoreState = KanbanState & KanbanActions;

export const useKanbanStore = create<KanbanStoreState>()(
  persist(
    set => ({
      ...INITIAL_KANBAN_STATE,

      moveCard: (cardId, newColumnId, overId) => {
        set(prev => {
          const cards = [...prev.cards];
          const cardIndex = cards.findIndex(c => c.id === cardId);
          if (cardIndex === -1) return prev;

          const [movedCard] = cards.splice(cardIndex, 1);
          movedCard.columnId = newColumnId;

          if (overId && overId !== newColumnId) {
            const overIndex = cards.findIndex(c => c.id === overId);
            if (overIndex !== -1) {
              cards.splice(overIndex, 0, movedCard);
              return { ...prev, cards };
            }
          }

          const lastColCardIndex = cards.reduce((last, c, i) => (c.columnId === newColumnId ? i : last), -1);
          cards.splice(lastColCardIndex + 1, 0, movedCard);
          return { ...prev, cards };
        });
      },

      addCard: data => {
        set(prev => ({
          ...prev,
          cards: [...prev.cards, { ...data, id: `card-${Date.now()}` }],
        }));
        toast.success(kanbanToastText.cardAdded(data.title));
      },

      updateCard: (cardId, data) => {
        const previous = useKanbanStore.getState().cards.find(c => c.id === cardId);
        const label = (data.title ?? previous?.title ?? 'la tarea').trim() || 'la tarea';
        set(prev => ({
          ...prev,
          cards: prev.cards.map(c => (c.id === cardId ? { ...c, ...data } : c)),
        }));
        toast.success(kanbanToastText.cardUpdated(label));
      },

      deleteCard: cardId => {
        const title = useKanbanStore.getState().cards.find(c => c.id === cardId)?.title ?? 'La tarea';
        set(prev => ({ ...prev, cards: prev.cards.filter(c => c.id !== cardId) }));
        toast.success(kanbanToastText.cardRemoved(title));
      },

      addColumn: data => {
        set(prev => ({
          ...prev,
          columns: [...prev.columns, { ...data, id: `col-${Date.now()}` }],
        }));
        toast.success(kanbanToastText.columnAdded(data.title));
      },

      updateColumn: (colId, data) => {
        const previous = useKanbanStore.getState().columns.find(c => c.id === colId);
        const label = (data.title ?? previous?.title ?? 'la columna').trim() || 'la columna';
        set(prev => ({
          ...prev,
          columns: prev.columns.map(c => (c.id === colId ? { ...c, ...data } : c)),
        }));
        toast.success(kanbanToastText.columnUpdated(label));
      },

      deleteColumn: colId => {
        const snapshot = useKanbanStore.getState();
        const col = snapshot.columns.find(c => c.id === colId);
        const title = col?.title ?? 'la columna';
        const taskCount = snapshot.cards.filter(c => c.columnId === colId).length;
        set(prev => ({
          columns: prev.columns.filter(c => c.id !== colId),
          cards: prev.cards.filter(c => c.columnId !== colId),
        }));
        toast.success(kanbanToastText.columnRemoved(title, taskCount));
      },
    }),
    {
      name: 'kanban-board',
      storage: createJSONStorage(() => sessionStorage),
      partialize: state => ({ columns: state.columns, cards: state.cards }),
    }
  )
);
