import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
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
          titulo="Estamos aqui para ajudar"
          texto="Para proteger sua privacidade, a ajuda chega por meio das instituições parceiras da rede."
        />

        <div className="mt-10 flex flex-col gap-6 rounded-3xl bg-secondary p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold">Você ou sua família precisam de apoio?</h2>
            <p className="mt-2 text-muted-foreground">
              Procure a instituição parceira mais próxima. Ela cadastra a necessidade e organiza a entrega.
            </p>
          </div>
          <Button asChild size="lg" className="rounded-full">
            <Link to="/instituicoes">
              <MapPin className="size-5" /> Ver instituição mais próxima
            </Link>
          </Button>
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10">
          <h2 className="mb-6 text-2xl font-bold">Sou uma instituição parceira</h2>
          <FormNecessidade />
        </div>
      </section>
    </PageShell>
  );
}
