import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Heart, MapPin, Clock } from "lucide-react";

import heroImg from "@/assets/hero-doacao.jpg";
import { Button } from "@/components/ui/button";
import { AcaoPrincipal } from "@/components/rede/AcaoPrincipal";
import { PrioridadeBadge } from "@/components/rede/PrioridadeBadge";
import {
  CATEGORIAS,
  NECESSIDADES_INICIAIS,
  PONTOS_APOIO,
  ordenarPorPrioridade,
  type Categoria,
  type Necessidade,
} from "@/lib/rede-solidaria";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rede Solidária Inteligente — conecte quem ajuda a quem precisa" },
      {
        name: "description",
        content:
          "Cadastre doações, veja as necessidades das instituições parceiras e encontre pontos de entrega na sua comunidade.",
      },
      { property: "og:title", content: "Rede Solidária Inteligente" },
      {
        property: "og:description",
        content: "Conectando quem quer ajudar a quem precisa de ajuda.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categoriaInfo = (id: Categoria) => CATEGORIAS.find((c) => c.id === id)!;

function Index() {
  const [aba, setAba] = useState("doar");
  const [necessidades, setNecessidades] = useState<Necessidade[]>(NECESSIDADES_INICIAIS);
  const [doacoes, setDoacoes] = useState(0);
  const [voluntarios, setVoluntarios] = useState(0);
  const [filtro, setFiltro] = useState<Categoria | "todas">("todas");

  const lista = useMemo(
    () => ordenarPorPrioridade(filtro === "todas" ? necessidades : necessidades.filter((n) => n.categoria === filtro)),
    [necessidades, filtro],
  );
  const instituicoes = new Set(necessidades.map((n) => n.instituicao)).size;

  function irPara(a: string) {
    setAba(a);
    document.getElementById("conectar")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#inicio" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
              <Heart className="size-4 fill-current" />
            </span>
            Rede Solidária
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <a href="#necessidades" className="hover:text-foreground">Necessidades</a>
            <a href="#pontos" className="hover:text-foreground">Pontos de apoio</a>
            <a href="#impacto" className="hover:text-foreground">Impacto</a>
          </nav>
          <Button size="sm" className="rounded-full" onClick={() => irPara("doar")}>
            Quero doar
          </Button>
        </div>
      </header>

      {/* Apresentação */}
      <section id="inicio" className="bg-hero text-hero-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
              💜 Rede Solidária Inteligente
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] md:text-6xl">
              Conectando quem quer ajudar a quem precisa de ajuda.
            </h1>
            <p className="mt-6 max-w-xl text-lg opacity-85">
              Muita gente quer doar, mas não sabe quem precisa, o que é mais urgente ou onde entregar. A rede une
              doadores, instituições sociais e voluntários para que cada doação chegue ao lugar certo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                onClick={() => irPara("doar")}
                className="h-14 rounded-full bg-accent px-8 text-base font-semibold text-accent-foreground hover:bg-accent/90"
              >
                Conectar minha ajuda <ArrowRight className="size-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => irPara("ajuda")}
                className="h-14 rounded-full border-hero-foreground/40 bg-transparent px-8 text-base text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
              >
                Minha instituição precisa de ajuda
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src={heroImg}
              alt="Mãos de várias pessoas segurando uma caixa com alimentos, roupas, sabonete e cadernos"
              width={1200}
              height={1008}
              className="w-full rounded-[2rem] object-cover shadow-soft"
            />
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-card px-5 py-4 text-card-foreground shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Mais urgente agora</p>
              <p className="mt-1 font-display text-xl font-bold">🥫 Alimentos · 🧴 Higiene</p>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="border-b border-border py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["🎁", "Cadastre uma doação", "Conte o que você quer doar."],
            ["📋", "Necessidades reais", "Instituições informam o que falta."],
            ["🔗", "Conexão", "A rede aproxima oferta e necessidade."],
            ["📍", "Pontos de apoio", "Locais parceiros para entregar."],
            ["📊", "Impacto", "Acompanhe quem foi beneficiado."],
          ].map(([e, t, d], i) => (
            <div key={t} className="space-y-2">
              <p className="text-xs font-semibold text-muted-foreground">0{i + 1}</p>
              <p className="text-3xl" aria-hidden>{e}</p>
              <h3 className="text-lg font-bold">{t}</h3>
              <p className="text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <AcaoPrincipal
        aba={aba}
        onAba={setAba}
        necessidades={necessidades}
        onDoacao={() => setDoacoes((d) => d + 1)}
        onNecessidade={(n) => setNecessidades((l) => [n, ...l])}
        onVoluntario={() => setVoluntarios((v) => v + 1)}
      />

      {/* Painel de necessidades */}
      <section id="necessidades" className="scroll-mt-20 bg-secondary/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Painel de necessidades</p>
              <h2 className="mt-3 text-4xl font-bold">O que as instituições mais precisam</h2>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo">
              {[{ id: "todas" as const, label: "Todas", emoji: "" }, ...CATEGORIAS].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={filtro === c.id}
                  onClick={() => setFiltro(c.id)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                    filtro === c.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:bg-background",
                  )}
                >
                  {c.emoji && <span aria-hidden className="mr-1">{c.emoji}</span>}
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
            <div className="hidden grid-cols-[1.2fr_1.6fr_1fr_auto] gap-4 border-b border-border px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground md:grid">
              <span>Necessidade</span>
              <span>Itens</span>
              <span>Instituição</span>
              <span>Prioridade</span>
            </div>
            <ul>
              {lista.length === 0 && (
                <li className="px-6 py-10 text-center text-muted-foreground">Nenhuma necessidade nesta categoria agora.</li>
              )}
              {lista.map((n) => {
                const c = categoriaInfo(n.categoria);
                return (
                  <li
                    key={n.id}
                    className="grid gap-2 border-b border-border px-6 py-4 last:border-b-0 md:grid-cols-[1.2fr_1.6fr_1fr_auto] md:items-center md:gap-4"
                  >
                    <span className="font-semibold">
                      <span aria-hidden className="mr-2">{c.emoji}</span>
                      {c.label}
                    </span>
                    <span className="text-sm text-muted-foreground">{n.item}</span>
                    <span className="text-sm">
                      {n.instituicao}
                      <span className="block text-xs text-muted-foreground">{n.bairro}</span>
                    </span>
                    <PrioridadeBadge prioridade={n.prioridade} />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Pontos de apoio */}
      <section id="pontos" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Pontos de apoio</p>
          <h2 className="mt-3 text-4xl font-bold">Onde entregar e receber doações</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PONTOS_APOIO.map((p) => (
              <article key={p.id} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <MapPin className="size-6 text-primary" />
                <h3 className="mt-4 text-xl font-bold">{p.nome}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.endereco}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="size-4" /> {p.horario}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.recebe.map((r) => (
                    <span key={r} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">
                      {categoriaInfo(r).emoji} {categoriaInfo(r).label}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Impacto */}
      <section id="impacto" className="scroll-mt-20 bg-hero py-20 text-hero-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Acompanhe o impacto</p>
          <h2 className="mt-3 text-4xl font-bold">Juntos, a rede já fez diferença</h2>
          <dl className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              [128 + doacoes, "doações conectadas"],
              [instituicoes, "instituições parceiras"],
              [46 + voluntarios, "voluntários ativos"],
              [1240, "pessoas beneficiadas"],
            ].map(([n, l]) => (
              <div key={l as string} className="border-l-2 border-accent pl-4">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-5xl font-bold">{(n as number).toLocaleString("pt-BR")}</dd>
                <dd className="mt-1 text-sm opacity-80">{l}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-hero-foreground/10 p-8">
            <p className="max-w-xl font-display text-2xl font-bold">
              Sua ajuda pode ser a próxima conexão.
            </p>
            <Button
              size="lg"
              onClick={() => irPara("doar")}
              className="h-12 rounded-full bg-accent px-7 font-semibold text-accent-foreground hover:bg-accent/90"
            >
              Conectar minha ajuda <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-muted-foreground">
        💜 Rede Solidária Inteligente — tecnologia e ação comunitária
      </footer>
    </div>
  );
}
