import { createFileRoute } from "@tanstack/react-router";
import { campanhasQuery } from "@/lib/instituicoes-queries";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Clock, MapPin } from "lucide-react";

import { PageIntro, PageShell } from "@/components/rede/PageShell";
import { FormVoluntario } from "@/components/rede/Formularios";
import { Campanhas } from "@/components/rede/Campanhas";
import { BAIRROS, CATEGORIAS, instituicoesProximas, pontosProximos } from "@/lib/rede-solidaria";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/instituicoes")({
  loader: ({ context }) => context.queryClient.ensureQueryData(campanhasQuery),
  head: () => ({
    meta: [
      { title: "Instituição mais próxima — Rede Solidária Inteligente" },
      { name: "description", content: "Encontre o ponto de apoio mais perto de você para entregar ou receber doações." },
      { property: "og:title", content: "Instituição mais próxima — Rede Solidária Inteligente" },
      { property: "og:description", content: "Pontos de apoio para entregar e receber doações." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InstituicoesPage,
});

function InstituicoesPage() {
  const [bairro, setBairro] = useState<string | null>(null);
  const pontos = pontosProximos(bairro);

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <PageIntro
          etiqueta="Instituição mais próxima"
          titulo="Onde entregar e receber doações"
          texto="Escolha seu bairro para ver primeiro os pontos de apoio mais perto de você."
        />

        <div className="mt-8 flex flex-wrap gap-2" role="radiogroup" aria-label="Seu bairro">
          {BAIRROS.map((b) => (
            <Button
              key={b}
              type="button"
              role="radio"
              aria-checked={bairro === b}
              onClick={() => setBairro(bairro === b ? null : b)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                bairro === b ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary",
              )}
            >
              {b}
            </Button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {pontos.map((p) => {
            const perto = bairro !== null && p.bairro === bairro;
            return (
              <article
                key={p.id}
                className={cn(
                  "rounded-3xl border bg-card p-6",
                  perto ? "border-primary shadow-soft" : "border-border",
                )}
              >
                <div className="flex items-center justify-between">
                  <MapPin className="size-6 text-primary" />
                  {perto && (
                    <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                      No seu bairro
                    </span>
                  )}
                </div>
                <h2 className="mt-4 text-xl font-bold">{p.nome}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.endereco}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="size-4" /> {p.horario}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.recebe.map((r) => {
                    const c = CATEGORIAS.find((x) => x.id === r);
                    if (!c) return null;
                    return (
                      <span key={r} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">
                        {c.emoji} {c.label}
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
        {bairro && !pontos.some((p) => p.bairro === bairro) && (
          <p className="mt-6 text-sm text-muted-foreground">
            Ainda não há ponto de apoio em {bairro}. Estes são os mais próximos da rede.
          </p>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12">
        <div className="rounded-3xl border border-border bg-card p-6 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Campanhas</p>
          <h2 className="mt-2 font-display text-3xl font-bold">Campanhas das instituições</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            A instituição mais próxima cadastrada no portal faz a ponte: publica campanhas, recebe as doações e entrega às
            famílias cadastradas nela.
          </p>
          <div className="mt-8"><Campanhas bairro={bairro} /></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-3xl border border-border bg-card p-6 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Voluntariado</p>
          <h2 className="mt-2 font-display text-3xl font-bold">Quero ser voluntário em uma instituição</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            As instituições precisam de gente para separar, organizar e entregar as doações. Escolha onde quer ajudar.
          </p>
          <div className="mt-8">
            <FormVoluntario instituicoes={instituicoesProximas(bairro)} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
