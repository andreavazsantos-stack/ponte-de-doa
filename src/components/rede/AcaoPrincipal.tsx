import { useState, type FormEvent } from "react";
import { HandHeart, HeartHandshake, Home, MapPin, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CategoriaChips } from "./CategoriaChips";
import { PrioridadeBadge } from "./PrioridadeBadge";
import {
  PRIORIDADE_LABEL,
  conectarDoacao,
  pontosParaCategoria,
  type Categoria,
  type Necessidade,
  type Prioridade,
} from "@/lib/rede-solidaria";
import { cn } from "@/lib/utils";

type Props = {
  aba: string;
  onAba: (a: string) => void;
  necessidades: Necessidade[];
  onDoacao: () => void;
  onNecessidade: (n: Necessidade) => void;
  onVoluntario: () => void;
};

export function AcaoPrincipal({ aba, onAba, necessidades, onDoacao, onNecessidade, onVoluntario }: Props) {
  return (
    <section id="conectar" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Conecte sua ajuda</p>
          <h2 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">Como você quer participar?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Escolha um caminho. A rede aproxima o que você oferece das necessidades reais da comunidade.
          </p>
        </div>

        <Tabs value={aba} onValueChange={onAba} className="mt-10">
          <TabsList className="grid h-auto w-full grid-cols-1 gap-2 bg-transparent p-0 sm:grid-cols-3">
            {[
              { v: "doar", icon: HandHeart, t: "Quero doar", d: "Ofereça alimentos, roupas e mais" },
              { v: "ajuda", icon: Home, t: "Preciso de ajuda", d: "Para instituições parceiras" },
              { v: "voluntario", icon: Users, t: "Quero ser voluntário", d: "Ajude a organizar e distribuir" },
            ].map(({ v, icon: Icon, t, d }) => (
              <TabsTrigger
                key={v}
                value={v}
                className="h-auto justify-start gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-left data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft"
              >
                <Icon className="size-6 shrink-0" />
                <span className="flex flex-col">
                  <span className="text-base font-semibold">{t}</span>
                  <span className="text-xs font-normal opacity-80">{d}</span>
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10">
            <TabsContent value="doar" className="mt-0">
              <FormDoar necessidades={necessidades} onDoacao={onDoacao} />
            </TabsContent>
            <TabsContent value="ajuda" className="mt-0">
              <FormNecessidade onNecessidade={onNecessidade} />
            </TabsContent>
            <TabsContent value="voluntario" className="mt-0">
              <FormVoluntario onVoluntario={onVoluntario} />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
}

function FormDoar({ necessidades, onDoacao }: { necessidades: Necessidade[]; onDoacao: () => void }) {
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [descricao, setDescricao] = useState("");
  const [nome, setNome] = useState("");
  const [contato, setContato] = useState("");
  const [resultado, setResultado] = useState<Categoria | null>(null);

  function enviar(e: FormEvent) {
    e.preventDefault();
    if (!categoria) {
      toast.error("Escolha o tipo de item que você quer doar.");
      return;
    }
    setResultado(categoria);
    onDoacao();
    toast.success("Doação registrada! Veja abaixo para onde ela pode ir.");
  }

  const conexoes = resultado ? conectarDoacao(resultado, necessidades) : [];
  const pontos = resultado ? pontosParaCategoria(resultado) : [];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      <form onSubmit={enviar} className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base font-semibold">O que você quer doar?</Label>
          <CategoriaChips value={categoria} onChange={setCategoria} label="Tipo de doação" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="descricao">Descreva os itens</Label>
          <Textarea
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Ex.: 5 kg de arroz e 2 pacotes de feijão"
            maxLength={300}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="nome-doador">Seu nome</Label>
            <Input id="nome-doador" value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={80} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contato-doador">Telefone ou e-mail</Label>
            <Input id="contato-doador" value={contato} onChange={(e) => setContato(e.target.value)} required maxLength={120} />
          </div>
        </div>
        <Button type="submit" size="lg" className="w-full rounded-full text-base sm:w-auto">
          <HeartHandshake className="size-5" /> Conectar minha doação
        </Button>
      </form>

      <div className="rounded-2xl bg-secondary p-6">
        {!resultado ? (
          <div className="flex h-full flex-col justify-center text-secondary-foreground">
            <h3 className="text-2xl font-bold">Para onde vai sua doação?</h3>
            <p className="mt-3 text-muted-foreground">
              Depois de enviar, mostramos as instituições que mais precisam do seu item e os pontos de entrega mais
              próximos.
            </p>
          </div>
        ) : (
          <div className="space-y-6" aria-live="polite">
            <div>
              <h3 className="text-2xl font-bold">Conexões encontradas</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {conexoes.length > 0
                  ? `${conexoes.length} ${conexoes.length === 1 ? "necessidade combina" : "necessidades combinam"} com sua doação.`
                  : "Nenhuma instituição pediu este item agora. Você ainda pode entregar em um ponto de apoio."}
              </p>
            </div>
            {conexoes.length > 0 && (
              <ul className="space-y-3">
                {conexoes.map((n) => (
                  <li key={n.id} className="flex items-start justify-between gap-3 rounded-xl bg-card p-4">
                    <div>
                      <p className="font-semibold">{n.instituicao}</p>
                      <p className="text-sm text-muted-foreground">
                        {n.item} · {n.bairro}
                      </p>
                    </div>
                    <PrioridadeBadge prioridade={n.prioridade} />
                  </li>
                ))}
              </ul>
            )}
            {pontos.length > 0 && (
              <div>
                <p className="text-sm font-semibold">Onde entregar</p>
                <ul className="mt-2 space-y-2">
                  {pontos.map((p) => (
                    <li key={p.id} className="flex gap-2 text-sm">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>
                        <strong>{p.nome}</strong> — {p.endereco} ({p.horario})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function FormNecessidade({ onNecessidade }: { onNecessidade: (n: Necessidade) => void }) {
  const [instituicao, setInstituicao] = useState("");
  const [bairro, setBairro] = useState("");
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [item, setItem] = useState("");
  const [prioridade, setPrioridade] = useState<Prioridade>("alta");

  function enviar(e: FormEvent) {
    e.preventDefault();
    if (!categoria) {
      toast.error("Escolha o tipo de item necessário.");
      return;
    }
    onNecessidade({
      id: crypto.randomUUID(),
      instituicao: instituicao.trim(),
      bairro: bairro.trim(),
      categoria,
      item: item.trim(),
      prioridade,
    });
    toast.success("Necessidade publicada no painel.");
    setItem("");
    setCategoria(null);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      <form onSubmit={enviar} className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="instituicao">Nome da instituição</Label>
            <Input id="instituicao" value={instituicao} onChange={(e) => setInstituicao(e.target.value)} required maxLength={80} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bairro">Bairro</Label>
            <Input id="bairro" value={bairro} onChange={(e) => setBairro(e.target.value)} required maxLength={60} />
          </div>
        </div>
        <div className="space-y-3">
          <Label className="text-base font-semibold">Do que vocês precisam?</Label>
          <CategoriaChips value={categoria} onChange={setCategoria} label="Tipo de necessidade" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="item">Itens mais necessários</Label>
          <Input id="item" value={item} onChange={(e) => setItem(e.target.value)} placeholder="Ex.: leite em pó e fraldas" required maxLength={120} />
        </div>
        <div className="space-y-3">
          <Label className="text-base font-semibold">Prioridade</Label>
          <div role="radiogroup" aria-label="Prioridade" className="flex gap-2">
            {(["alta", "media", "baixa"] as Prioridade[]).map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={prioridade === p}
                onClick={() => setPrioridade(p)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  prioridade === p
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:bg-secondary",
                )}
              >
                {PRIORIDADE_LABEL[p]}
              </button>
            ))}
          </div>
        </div>
        <Button type="submit" size="lg" className="rounded-full text-base">
          Publicar necessidade
        </Button>
      </form>
      <aside className="rounded-2xl bg-secondary p-6">
        <ShieldCheck className="size-8 text-primary" />
        <h3 className="mt-4 text-2xl font-bold">Privacidade em primeiro lugar</h3>
        <p className="mt-3 text-muted-foreground">
          Nesta primeira versão, as necessidades são cadastradas por instituições parceiras. Assim, os dados das famílias
          atendidas ficam protegidos e a distribuição é mais organizada.
        </p>
      </aside>
    </div>
  );
}

function FormVoluntario({ onVoluntario }: { onVoluntario: () => void }) {
  const opcoes = ["Organização", "Distribuição", "Transporte", "Divulgação"];
  const [nome, setNome] = useState("");
  const [contato, setContato] = useState("");
  const [escolhas, setEscolhas] = useState<string[]>([]);
  const [enviado, setEnviado] = useState(false);

  function enviar(e: FormEvent) {
    e.preventDefault();
    if (escolhas.length === 0) {
      toast.error("Escolha pelo menos uma forma de ajudar.");
      return;
    }
    onVoluntario();
    setEnviado(true);
    toast.success("Obrigado! Entraremos em contato.");
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      <form onSubmit={enviar} className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="nome-vol">Seu nome</Label>
            <Input id="nome-vol" value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={80} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contato-vol">Telefone ou e-mail</Label>
            <Input id="contato-vol" value={contato} onChange={(e) => setContato(e.target.value)} required maxLength={120} />
          </div>
        </div>
        <div className="space-y-3">
          <Label className="text-base font-semibold">Como você pode ajudar?</Label>
          <div className="flex flex-wrap gap-2">
            {opcoes.map((o) => {
              const ativo = escolhas.includes(o);
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => setEscolhas((s) => (ativo ? s.filter((x) => x !== o) : [...s, o]))}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    ativo ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary",
                  )}
                >
                  {o}
                </button>
              );
            })}
          </div>
        </div>
        <Button type="submit" size="lg" className="rounded-full text-base">
          Quero ser voluntário
        </Button>
      </form>
      <aside className="rounded-2xl bg-secondary p-6">
        <Users className="size-8 text-primary" />
        <h3 className="mt-4 text-2xl font-bold">
          {enviado ? `Bem-vindo à rede${nome ? `, ${nome.split(" ")[0]}` : ""}!` : "Toda ajuda conta"}
        </h3>
        <p className="mt-3 text-muted-foreground">
          {enviado
            ? "Seu cadastro foi recebido. Uma instituição parceira vai chamar você para a próxima ação."
            : "Voluntários ajudam a separar, organizar e levar as doações até quem precisa."}
        </p>
      </aside>
    </div>
  );
}

