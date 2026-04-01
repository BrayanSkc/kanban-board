import { useState } from 'react';
import type { KanbanColumn } from '../../types/kanban';
import { COLUMN_COLORS } from '../../utils/kanban.constants';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { Button } from '../ui/Button';
import { ColorSwatchPicker } from '../ui/ColorSwatchPicker';
import { FieldLabel, TextInput } from '../ui/formPrimitives';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { ModalFrame } from '../ui/ModalFrame';

interface ColumnModalProps {
  column?: KanbanColumn;
  onSave: (data: Omit<KanbanColumn, 'id'>) => void;
  onDelete?: () => void;
  onClose: () => void;
}

export function ColumnModal({ column, onSave, onDelete, onClose }: ColumnModalProps) {
  const [title, setTitle] = useState(column?.title ?? '');
  const [color, setColor] = useState(column?.color ?? COLUMN_COLORS[0]);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  useEscapeKey(() => {
    if (deleteConfirmOpen) setDeleteConfirmOpen(false);
    else onClose();
  });

  const handleSubmit = () => {
    if (!title.trim()) return;
    onSave({ title: title.trim(), color });
    onClose();
  };

  const footer = (
    <div className="mt-6 flex items-center justify-between">
      {onDelete ? (
        <Button
          variant="outline"
          className="border-0 bg-transparent px-0 py-1.5 text-red-600 hover:bg-transparent hover:text-red-700"
          onClick={() => setDeleteConfirmOpen(true)}
        >
          Eliminar
        </Button>
      ) : (
        <span />
      )}
      <div className="flex gap-2">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {column ? 'Guardar' : 'Crear'}
        </Button>
      </div>
    </div>
  );

  return (
    <>
    <ModalFrame
      title={column ? 'Editar columna' : 'Nueva columna'}
      onClose={onClose}
      footer={footer}
      panelMaxClass="max-w-[min(20rem,92vw)]"
    >
      <div className="mb-3.5">
        <FieldLabel required>Nombre</FieldLabel>
        <TextInput value={title} onChange={e => setTitle(e.target.value)} placeholder="Ej. En progreso" autoFocus />
      </div>

      <div className="mb-6">
        <FieldLabel className="mb-2">Color</FieldLabel>
        <ColorSwatchPicker colors={COLUMN_COLORS} value={color} onChange={setColor} />
      </div>
    </ModalFrame>

    {deleteConfirmOpen && onDelete && column && (
      <ConfirmDialog
        type="column"
        name={column.title}
        confirmLabel="Sí, eliminar"
        cancelLabel="No, volver"
        onCancel={() => setDeleteConfirmOpen(false)}
        onConfirm={() => {
          onDelete();
          setDeleteConfirmOpen(false);
        }}
      />
    )}
    </>
  );
}
