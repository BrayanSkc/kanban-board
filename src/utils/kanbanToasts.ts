/** Longitud máxima del nombre en el texto del toast (evita toasts enormes). */
const LABEL_MAX = 44;

function clipLabel(text: string): string {
  const t = text.trim();
  if (t.length <= LABEL_MAX) return t;
  return `${t.slice(0, LABEL_MAX - 1)}…`;
}

export const kanbanToastText = {
  cardAdded: (title: string) =>
    `${clipLabel(title)} se agrego de forma exitosa.`,

  cardUpdated: (title: string) =>
    `Se guardaron los cambios en ${clipLabel(title)}.`,

  cardRemoved: (title: string) =>
    `${clipLabel(title)} se eliminó del tablero.`,

  columnAdded: (title: string) =>
    `Se creó la columna ${clipLabel(title)}. Puedes añadir o mover tareas.`,

  columnUpdated: (title: string) =>
    `Se actualizó la columna ${clipLabel(title)}.`,

  columnRemoved: (title: string, taskCount: number) => {
    const t = clipLabel(title);
    if (taskCount <= 0) return `Se eliminó la columna ${t}.`;
    if (taskCount === 1) return `Se eliminó la columna ${t} y la tarea que contenía.`;
    return `Se eliminó la columna ${t} y las ${taskCount} tareas que tenía.`;
  },

  /** Columna con tarjetas: no se puede borrar desde el icono rápido. */
  columnNotEmpty: () =>
    'No puedes eliminar esta columna porque tiene tareas asociadas.',
} as const;
