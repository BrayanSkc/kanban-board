import { Button } from './Button';

interface ConfirmDialogProps {
  name: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  type: 'task' | 'column';
}

export function ConfirmDialog({
  name,
  confirmLabel = 'Eliminar',
  cancelLabel = 'Cancelar',
  onConfirm,
  onCancel,
  type,
}: ConfirmDialogProps) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50"
      onClick={onCancel}
      role="presentation"
    >
      <div
        className="w-full max-w-[min(24rem,92vw)] rounded-xl bg-white p-6 shadow-xl"
        onClick={e => e.stopPropagation()}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-desc"
      >
        <h3 id="confirm-dialog-title" className="mb-2 text-base font-semibold text-gray-900">
          {type === 'task' ? '¿Eliminar tarea?' : '¿Eliminar columna?'}
        </h3>
        <p id="confirm-dialog-desc" className="mb-6 text-base leading-relaxed text-gray-500">
          {type === 'task' ? (
            <>
              ¿Seguro que deseas eliminar la tarea{' '}
              <span className="font-semibold text-gray-900">«{name}»</span>?
            </>
          ) : (
            <>
              ¿Seguro que deseas eliminar la columna{' '}
              <span className="font-semibold text-gray-900">«{name}»</span>? Las tareas de esta columna también se
              eliminarán.
            </>
          )}
          <span className="mt-3 block text-sm text-red-500">Esta acción no se puede deshacer.</span>
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant="primary" className="bg-red-600 hover:bg-red-700" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
