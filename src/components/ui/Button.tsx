import type { ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'dashed';

const variantClass: Record<ButtonVariant, string> = {
  primary:
    'cursor-pointer rounded-lg border-0 bg-gray-900 px-3.5 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50',
  secondary:
    'cursor-pointer rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm text-gray-700 disabled:cursor-not-allowed disabled:opacity-50',
  outline:
    'cursor-pointer rounded-lg border border-gray-200 bg-transparent px-3.5 py-2 text-sm text-gray-700 disabled:cursor-not-allowed disabled:opacity-50',
  dashed:
    'cursor-pointer border border-dashed border-gray-300 bg-transparent text-left text-xs text-gray-400 transition-colors duration-100 hover:bg-white hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({ variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) {
  const base = variantClass[variant];
  return <button type={type} className={`${base} ${className}`.trim()} {...props} />;
}
