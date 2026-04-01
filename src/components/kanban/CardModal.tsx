import { useState } from 'react';
import type { KanbanCard, KanbanColumn, Priority } from '../../types/kanban';
import { PRIORITY_CONFIG } from '../../utils/kanban.constants';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { Button } from '../ui/Button';
import { FieldLabel, SelectField, TextAreaField, TextInput } from '../ui/formPrimitives';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { ModalFrame } from '../ui/ModalFrame';

interface CardModalProps {
  card?: KanbanCard;
  columns: KanbanColumn[];
  defaultColumnId?: string;
  onSave: (data: Omit<KanbanCard, 'id'>) => void;
  onDelete?: () => void;
  onClose: () => void;
}

export function CardModal({ card, columns, defaultColumnId, onSave, onDelete, onClose }: CardModalProps) {
  const [title, setTitle] = useState(card?.title ?? '');
  const [description, setDescription] = useState(card?.description ?? '');
  const [priority, setPriority] = useState<Priority>(card?.priority ?? 'none');
  const [tag, setTag] = useState(card?.tag ?? '');
  const [columnId, setColumnId] = useState(card?.columnId ?? defaultColumnId ?? columns[0]?.id ?? '');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  useEscapeKey(() => {
    if (deleteConfirmOpen) setDeleteConfirmOpen(false);
    else onClose();
  });

  const handleSubmit = () => {
    if (!title.trim()) return;
    onSave({ title: title.trim(), description: description.trim(), priority, tag: tag.trim(), columnId });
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
          {card ? 'Guardar' : 'Crear tarea'}
        </Button>
      </div>
    </div>
  );

  return (
    <>
    <ModalFrame title={card ? 'Editar tarea' : 'Nueva tarea'} onClose={onClose} footer={footer}>
      <div className="mb-3">
        <FieldLabel required>Título</FieldLabel>
        <TextInput
          maxLength={50}
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Nombre de la tarea"
          autoFocus
        />
      </div>

      <div className="mb-3">
        <FieldLabel>Descripción</FieldLabel>
        <TextAreaField
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Descripción opcional..."
        />
      </div>

      <div className="mb-3 grid grid-cols-2 gap-2.5">
        <div>
          <FieldLabel>Columna</FieldLabel>
          {columns.length > 1 ? (
            <SelectField value={columnId} onChange={e => setColumnId(e.target.value)}>
              {columns.map(c => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </SelectField>
          ) : (
            <TextInput value={columns[0]?.title ?? ''} onChange={e => setColumnId(e.target.value)} disabled />
          )}
        </div>
        <div>
          <FieldLabel>Prioridad</FieldLabel>
          <SelectField value={priority} onChange={e => setPriority(e.target.value as Priority)}>
            {(Object.entries(PRIORITY_CONFIG) as [Priority, (typeof PRIORITY_CONFIG)[Priority]][]).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </SelectField>
        </div>
      </div>

      <div className="mb-0">
        <FieldLabel>Etiqueta</FieldLabel>
        <TextInput value={tag} onChange={e => setTag(e.target.value)} placeholder="Ej. Diseño, Backend, QA..." />
      </div>
    </ModalFrame>

    {deleteConfirmOpen && onDelete && card && (
      <ConfirmDialog
        type="task"
        name={card.title}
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
