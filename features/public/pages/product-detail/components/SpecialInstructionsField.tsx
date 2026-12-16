"use client";

interface SpecialInstructionsFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export function SpecialInstructionsField({
  value,
  onChange,
}: SpecialInstructionsFieldProps) {
  return (
    <section className="py-6">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor="special-instructions"
          className="font-display text-base font-extrabold tracking-tight text-foreground"
        >
          Instrucciones especiales
        </label>
        <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
          Opcional
        </span>
      </div>

      <textarea
        id="special-instructions"
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ej. Sin cebolla, ají aparte, salsa extra..."
        className="mt-3 w-full resize-none border-b border-border bg-transparent pb-2 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-cta focus:outline-none"
      />
    </section>
  );
}
