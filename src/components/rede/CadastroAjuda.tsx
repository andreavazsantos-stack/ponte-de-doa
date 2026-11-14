import { useState, type FormEvent } from "react";
import { Building2, CheckCircle2, HandHeart, Phone, ShieldCheck, UserRound } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  BAIRROS,
  CATEGORIAS,
  INSTITUICOES,
  instituicoesProximas,
  pendenciasPedido,
  type Categoria,
} from "@/lib/rede-solidaria";
import { cn } from "@/lib/utils";

const chip = (ativo: boolean) =>
  cn(
    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
    ativo ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary",
  );

export function CadastroAjuda() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [bairro, setBairro] = useState("");
  const [pessoas, setPessoas] = useState("1");
  const [itens, setItens] = useState<Categoria[]>([]);
  const [observacao, setObservacao] = useState("");
  const [instituicaoId, setInstituicaoId] = useState("");
  const [consentimento, setConsentimento] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const instituicoes = instituicoesProximas(bairro || null);
  const escolhida = INSTITUICOES.find((i) => i.id === instituicaoId);

  function escolherBairro(b: string) {
    setBairro(b);
    // sugere a instituição do bairro, se a pessoa ainda não escolheu
    if (!instituicaoId) {
      const sugestao = INSTITUICOES.find((i) => i.bairro === b);
      if (sugestao) setInstituicaoId(sugestao.id);
    }
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    const faltas = pendenciasPedido({
      nome,
      telefone,
      bairro,
      pessoas: Number(pessoas),
      itens,
      instituicaoId,
      consentimento,
    });
    if (faltas.length > 0) {
      toast.error(faltas[0]);
      return;
    }
    setEnviado(true);
    toast.success("Pedido enviado para a instituição.");
  }

  if (enviado && escolhida) {
    return (
      <div className="mx-auto max-w-2xl py-6 text-center" aria-live="polite">
        <CheckCircle2 className="mx-auto size-14 text-primary" />
        <h2 className="mt-4 text-3xl font-bold">Pedido recebido, {nome.split(" ")[0]}!</h2>
        <p className="mt-3 text-muted-foreground">
          A instituição <strong className="text-foreground">{escolhida.nome}</strong> vai entrar em contato pelo telefone{" "}
          {telefone} para combinar a entrega.
        </p>
        <ol className="mt-8 grid gap-3 text-left sm:grid-cols-3">
          {[
            { icon: HandHeart, t: "Doador", d: "Entrega a doação na instituição." },
            { icon: Building2, t: escolhida.nome, d: "Recebe, separa e leva até você." },
            { icon: UserRound, t: "Você", d: "Recebe a ajuda em casa ou retira." },
          ].map(({ icon: Icon, t, d }, i) => (
            <li key={i} className="rounded-2xl bg-secondary p-4">
              <Icon className="size-6 text-primary" />
              <p className="mt-2 font-semibold">{t}</p>
              <p className="text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Phone className="size-4" /> Contato da instituição: {escolhida.telefone}
        </p>
        <Button variant="outline" className="mt-6 rounded-full" onClick={() => setEnviado(false)}>
          Editar pedido
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="space-y-10" noValidate>
      {/* 1. Pessoa */}
      <fieldset className="space-y-5">
        <legend className="flex items-center gap-3 font-display text-2xl font-bold">
          <span className="grid size-8 place-items-center rounded-full bg-primary text-sm text-primary-foreground">1</span>
          Quem precisa de ajuda
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="nome-pessoa">Nome completo</Label>
            <Input id="nome-pessoa" value={nome} onChange={(e) => setNome(e.target.value)} maxLength={100} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tel-pessoa">Telefone com DDD</Label>
            <Input
              id="tel-pessoa"
              type="tel"
              inputMode="tel"
              placeholder="(11) 90000-0000"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              maxLength={20}
            />
          </div>
        </div>
        <div className="space-y-3">
          <Label>Bairro</Label>
          <div role="radiogroup" aria-label="Bairro" className="flex flex-wrap gap-2">
            {BAIRROS.map((b) => (
              <button
                key={b}
                type="button"
                role="radio"
                aria-checked={bairro === b}
                onClick={() => escolherBairro(b)}
                className={chip(bairro === b)}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
        <div className="max-w-[12rem] space-y-2">
          <Label htmlFor="pessoas">Pessoas na casa</Label>
          <Input
            id="pessoas"
            type="number"
            min={1}
            max={30}
            value={pessoas}
            onChange={(e) => setPessoas(e.target.value)}
          />
        </div>
      </fieldset>

      {/* 2. Necessidade */}
      <fieldset className="space-y-5">
        <legend className="flex items-center gap-3 font-display text-2xl font-bold">
          <span className="grid size-8 place-items-center rounded-full bg-primary text-sm text-primary-foreground">2</span>
          Do que precisa
        </legend>
        <div className="flex flex-wrap gap-2">
          {CATEGORIAS.map((c) => {
            const ativo = itens.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={ativo}
                onClick={() => setItens((s) => (ativo ? s.filter((x) => x !== c.id) : [...s, c.id]))}
                className={chip(ativo)}
              >
                <span aria-hidden>{c.emoji}</span>
                {c.label}
              </button>
            );
          })}
        </div>
        <div className="space-y-2">
          <Label htmlFor="obs">Conte um pouco mais (opcional)</Label>
          <Textarea
            id="obs"
            value={observacao}
            onChange={(e) => setObservacao(e.target.value)}
            placeholder="Ex.: roupas para criança de 6 anos, leite para bebê"
            maxLength={400}
          />
        </div>
      </fieldset>

      {/* 3. Instituição ponte */}
      <fieldset className="space-y-5">
        <legend className="flex items-center gap-3 font-display text-2xl font-bold">
          <span className="grid size-8 place-items-center rounded-full bg-primary text-sm text-primary-foreground">3</span>
          Instituição que vai fazer a entrega
        </legend>
        <p className="-mt-2 text-sm text-muted-foreground">
          A instituição é a ponte: ela recebe o material dos doadores e entrega às pessoas cadastradas nela. As mais
          perto do seu bairro aparecem primeiro.
        </p>
        <div role="radiogroup" aria-label="Instituição" className="grid gap-3 sm:grid-cols-2">
          {instituicoes.map((i) => {
            const ativo = instituicaoId === i.id;
            const perto = bairro !== "" && i.bairro === bairro;
            return (
              <button
                key={i.id}
                type="button"
                role="radio"
                aria-checked={ativo}
                onClick={() => setInstituicaoId(i.id)}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors",
                  ativo ? "border-primary bg-primary/5 ring-2 ring-primary" : "border-border bg-card hover:bg-secondary",
                )}
              >
                <Building2 className="mt-0.5 size-5 shrink-0 text-primary" />
                <span className="flex-1">
                  <span className="block font-semibold">{i.nome}</span>
                  <span className="block text-sm text-muted-foreground">{i.bairro}</span>
                </span>
                {perto && (
                  <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                    Mais perto
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="flex items-start gap-3 rounded-2xl bg-secondary p-5">
        <Checkbox
          id="consentimento"
          checked={consentimento}
          onCheckedChange={(v) => setConsentimento(v === true)}
          className="mt-0.5"
        />
        <Label htmlFor="consentimento" className="cursor-pointer text-sm font-normal leading-relaxed">
          <ShieldCheck className="mr-1 inline size-4 text-primary" />
          Autorizo o envio dos meus dados <strong>somente para a instituição escolhida</strong>, para que ela organize a
          entrega. Meus dados não aparecem para doadores.
        </Label>
      </div>

      <Button type="submit" size="lg" className="h-12 rounded-full px-8 text-base">
        Enviar pedido de ajuda
      </Button>
    </form>
  );
}
