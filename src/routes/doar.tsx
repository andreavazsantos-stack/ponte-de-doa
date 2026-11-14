import { createFileRoute } from "@tanstack/react-router";

import { FormDoar } from "@/components/rede/Formularios";
import { PageIntro, PageShell } from "@/components/rede/PageShell";
import { NECESSIDADES_INICIAIS } from "@/lib/rede-solidaria";

export const Route = createFileRoute("/doar")({
  head: () => ({
    meta: [
      { title: "Quero doar — Rede Solidária Inteligente" },
      { name: "description", content: "Conte o que você quer doar e veja quais instituições mais precisam do seu item." },
      { property: "og:title", content: "Quero doar — Rede Solidária Inteligente" },
      { property: "og:description", content: "Conte o que você quer doar e veja para onde sua doação pode ir." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DoarPage,
});

function DoarPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <PageIntro
          etiqueta="Quero doar"
          titulo="O que você quer doar?"
          texto="Escolha o tipo de item e mostramos as instituições que mais precisam dele e onde entregar."
        />
        <div className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10">
          <FormDoar necessidades={NECESSIDADES_INICIAIS} />
        </div>
      </section>
    </PageShell>
  );
}
