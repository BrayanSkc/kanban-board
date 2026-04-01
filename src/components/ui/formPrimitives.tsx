import type { InputHTMLAttributes, LabelHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

const labelBaseClass = 'block text-xs font-medium text-gray-500';

const inputBaseClass =
  'box-border w-full rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-2 font-inherit text-sm text-gray-900 outline-none focus:border-gray-300 focus:ring-1 focus:ring-gray-300';

interface FieldLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
  required?: boolean;
}

export function FieldLabel({ children, className = 'mb-1', required, ...rest }: FieldLabelProps) {
  return (
    <label className={`${labelBaseClass} ${className}`.trim()} {...rest}>
      {children}
      {required && <span className="text-red-500"> *</span>}
    </label>
  );
}

export type TextInputProps = InputHTMLAttributes<HTMLInputElement>;

export function TextInput({ className = '', ...rest }: TextInputProps) {
  return <input className={`${inputBaseClass} ${className}`.trim()} {...rest} />;
}

export type TextAreaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function TextAreaField({ className = '', ...rest }: TextAreaFieldProps) {
  return (
    <textarea className={`${inputBaseClass} min-h-[70px] resize-y ${className}`.trim()} {...rest} />
  );
}

export type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement>;

export function SelectField({ className = '', ...rest }: SelectFieldProps) {
  return <select className={`${inputBaseClass} ${className}`.trim()} {...rest} />;
}
