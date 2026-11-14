import { CATEGORIAS, type Categoria } from "@/lib/rede-solidaria";
import { cn } from "@/lib/utils";

export function CategoriaChips({
  value,
  onChange,
  label,
}: {
  value: Categoria | null;
  onChange: (c: Categoria) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {CATEGORIAS.map((c) => {
        const ativo = value === c.id;
        return (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={ativo}
            onClick={() => onChange(c.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              ativo
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-secondary",
            )}
          >
            <span aria-hidden>{c.emoji}</span>
            {c.label}
          </button>
        );
      })}
    </div>
  );
}
