import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Megaphone } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CategoriaChips } from "./CategoriaChips";
import {
  CAMPANHAS_INICIAIS,
  CATEGORIAS,
  INSTITUICOES,
  campanhasProximas,
  progressoCampanha,
  type Campanha,
  type Categoria,
} from "@/lib/rede-solidaria";
import { cn } from "@/lib/utils";

export function Campanhas({ bairro }: { bairro: string | null }) {
  const [campanhas, setCampanhas] = useState<Campanha[]>(CAMPANHAS_INICIAIS);
  const [instituicaoId, setInstituicaoId] = useState("");
  const [titulo, setTitulo] = useState("");
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [descricao, setDescricao] = useState("");
  const [meta, setMeta] = useState("");

  function criar(e: FormEvent) {
    e.preventDefault();
    if (!instituicaoId) return void toast.error("Escolha a instituição.");
    if (!categoria) return void toast.error("Escolha o tipo de item da campanha.");
    const m = Number(meta);
    if (!Number.isInteger(m) || m < 1) return void toast.error("Informe uma meta em número de itens.");
    setCampanhas((c) => [
      { id: crypto.randomUUID(), instituicaoId, titulo: titulo.trim(), categoria, descricao: descricao.trim(), meta: m, arrecadado: 0 },
      ...c,
    ]);
    setTitulo(""); setDescricao(""); setMeta(""); setCategoria(null);
    toast.success("Campanha publicada! Doadores já podem ver.");
  }

  const lista = campanhasProximas(bairro, campanhas);

  return (
    <div className="space-y-10">
      <div className="grid gap-5 md:grid-cols-2">
        {lista.map((c) => {
          const inst = INSTITUICOES.find((i) => i.id === c.instituicaoId);
          const cat = CATEGORIAS.find((x) => x.id === c.categoria)!;
          const pct = progressoCampanha(c);
          return (
            <article key={c.id} className={cn("rounded-3xl border bg-background p-6", bairro && inst?.bairro === bairro ? "border-primary" : "border-border")}>
              <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">{cat.emoji} {cat.label}</span>
              <h3 className="mt-3 text-xl font-bold">{c.titulo}</h3>
              <p className="text-sm text-muted-foreground">{inst?.nome} · {inst?.bairro}</p>
              <p className="mt-2 text-sm">{c.descricao}</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{c.arrecadado} de {c.meta} itens ({pct}%)</p>
              <Button asChild size="sm" className="mt-4 rounded-full">
                <Link to="/doar">Quero doar para esta campanha</Link>
              </Button>
            </article>
          );
        })}
      </div>

      <form onSubmit={criar} className="space-y-5 rounded-3xl bg-secondary p-6">
        <div className="flex items-center gap-2">
          <Megaphone className="size-6 text-primary" />
          <h3 className="text-xl font-bold">Criar campanha da instituição</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Ex.: uma família cadastrada precisa de material escolar. A instituição abre a campanha, acompanha quem está
          doando e entrega o material à família — sem expor os dados dela.
        </p>
        <div className="space-y-2">
          <Label>Instituição</Label>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Instituição da campanha">
            {INSTITUICOES.map((i) => (
              <button key={i.id} type="button" role="radio" aria-checked={instituicaoId === i.id} onClick={() => setInstituicaoId(i.id)}
                className={cn("rounded-full border px-4 py-2 text-sm font-medium", instituicaoId === i.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card")}>
                {i.nome}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <div className="space-y-2">
            <Label htmlFor="camp-titulo">Nome da campanha</Label>
            <Input id="camp-titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)} required maxLength={60} placeholder="Ex.: Material escolar para 10 crianças" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="camp-meta">Meta (itens)</Label>
            <Input id="camp-meta" type="number" min={1} value={meta} onChange={(e) => setMeta(e.target.value)} required />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Tipo de item</Label>
          <CategoriaChips value={categoria} onChange={setCategoria} label="Tipo de item da campanha" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="camp-desc">O que precisa</Label>
          <Textarea id="camp-desc" value={descricao} onChange={(e) => setDescricao(e.target.value)} maxLength={200} placeholder="Sem nomes de famílias ou crianças" />
        </div>
        <Button type="submit" className="rounded-full">Publicar campanha</Button>
      </form>
    </div>
  );
}
