import { createFileRoute } from "@tanstack/react-router";

import { CadastroAjuda } from "@/components/rede/CadastroAjuda";
import { FormNecessidade } from "@/components/rede/Formularios";
import { PageIntro, PageShell } from "@/components/rede/PageShell";

export const Route = createFileRoute("/receber")({
  head: () => ({
    meta: [
      { title: "Preciso receber ajuda — Rede Solidária Inteligente" },
      { name: "description", content: "Encontre apoio por meio das instituições parceiras da sua comunidade." },
      { property: "og:title", content: "Preciso receber ajuda — Rede Solidária Inteligente" },
      { property: "og:description", content: "Encontre apoio por meio das instituições parceiras." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReceberPage,
});

function ReceberPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <PageIntro
          etiqueta="Preciso receber ajuda"
          titulo="Cadastre seu pedido de ajuda"
          texto="Preencha seus dados e escolha a instituição parceira que vai receber a doação e levar até você."
        />

        <div className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10">
          <CadastroAjuda />
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10">
          <h2 className="text-2xl font-bold">Sou uma instituição parceira</h2>
          <p className="mb-6 mt-1 text-muted-foreground">Cadastre os itens que sua instituição está precisando.</p>
          <FormNecessidade />
        </div>
      </section>
    </PageShell>
  );
}
