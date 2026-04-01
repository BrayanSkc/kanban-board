interface ColorSwatchPickerProps {
  colors: readonly string[];
  value: string;
  onChange: (color: string) => void;
}

export function ColorSwatchPicker({ colors, value, onChange }: ColorSwatchPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {colors.map(c => (
        <button
          key={c}
          type="button"
          onClick={() => onChange(c)}
          className="h-[26px] w-[26px] shrink-0 cursor-pointer rounded-full border-0 transition-transform duration-100"
          style={{
            background: c,
            outline: value === c ? `3px solid ${c}` : 'none',
            outlineOffset: '2px',
            transform: value === c ? 'scale(1.1)' : 'scale(1)',
          }}
          aria-label={`Color ${c}`}
          aria-pressed={value === c}
        />
      ))}
    </div>
  );
}
