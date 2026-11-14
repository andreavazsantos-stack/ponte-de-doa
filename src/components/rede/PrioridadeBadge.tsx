import { PRIORIDADE_LABEL, type Prioridade } from "@/lib/rede-solidaria";
import { cn } from "@/lib/utils";

const estilos: Record<Prioridade, string> = {
  alta: "bg-priority-alta/15 text-priority-alta ring-priority-alta/30",
  media: "bg-priority-media/20 text-foreground ring-priority-media/50",
  baixa: "bg-priority-baixa/15 text-priority-baixa ring-priority-baixa/30",
};

export function PrioridadeBadge({ prioridade }: { prioridade: Prioridade }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        estilos[prioridade],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {PRIORIDADE_LABEL[prioridade]}
    </span>
  );
}
