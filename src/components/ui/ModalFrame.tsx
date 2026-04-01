import type { ReactNode } from 'react';

interface ModalFrameProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer: ReactNode;
  /** Ancho máximo del panel (Tailwind). Por defecto ~384px; `max-w-xs` ≈ 320px para columnas. */
  panelMaxClass?: string;
}

export function ModalFrame({ title, onClose, children, footer, panelMaxClass = 'max-w-[min(24rem,92vw)]' }: ModalFrameProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
      role="presentation"
    >
      <div
        className={`w-full rounded-xl bg-white p-6 shadow-xl ${panelMaxClass}`}
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <h3 id="modal-title" className="mb-4 text-base font-semibold text-gray-900">
          {title}
        </h3>
        {children}
        {footer}
      </div>
    </div>
  );
}
