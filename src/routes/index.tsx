import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HandHeart, HeartHandshake, MapPin } from "lucide-react";

import heroImg from "@/assets/hero-doacao.jpg";
import { Historia } from "@/components/rede/Historia";
import { PageShell } from "@/components/rede/PageShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rede Solidária Inteligente — conecte quem ajuda a quem precisa" },
      {
        name: "description",
        content: "Doe, peça ajuda ou encontre a instituição parceira mais próxima da sua comunidade.",
      },
      { property: "og:title", content: "Rede Solidária Inteligente" },
      { property: "og:description", content: "Conectando quem quer ajudar a quem precisa de ajuda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ACOES = [
  {
    to: "/doar" as const,
    icon: HandHeart,
    titulo: "Quero doar",
    texto: "Alimentos, roupas, higiene ou material escolar.",
    destaque: true,
  },
  {
    to: "/receber" as const,
    icon: HeartHandshake,
    titulo: "Preciso receber ajuda",
    texto: "Pessoas, famílias e instituições que precisam de apoio.",
    destaque: false,
  },
  {
    to: "/instituicoes" as const,
    icon: MapPin,
    titulo: "Instituição mais próxima",
    texto: "Encontre onde entregar ou receber doações.",
    destaque: false,
  },
];

function Index() {
  return (
    <PageShell>
      <section className="bg-hero text-hero-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
              💜 Rede Solidária Inteligente
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] md:text-6xl">
              Conectando quem quer ajudar a quem precisa de ajuda.
            </h1>
            <p className="mt-6 max-w-xl text-lg opacity-85">
              Muita gente quer doar, mas não sabe quem precisa, o que é mais urgente ou onde entregar. A Rede Solidária
              une doadores, instituições sociais e famílias para que cada doação chegue ao lugar certo.
            </p>
          </div>
          <img
            src={heroImg}
            alt="Mãos de várias pessoas segurando uma caixa com alimentos, roupas, sabonete e cadernos"
            width={1200}
            height={1008}
            className="w-full rounded-[2rem] object-cover shadow-soft"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-bold md:text-3xl">Como você quer participar?</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {ACOES.map(({ to, icon: Icon, titulo, texto, destaque }) => (
            <Link
              key={to}
              to={to}
              className={
                destaque
                  ? "group flex flex-col rounded-3xl bg-primary p-7 text-primary-foreground shadow-soft transition-transform hover:-translate-y-1"
                  : "group flex flex-col rounded-3xl border border-border bg-card p-7 text-card-foreground transition-transform hover:-translate-y-1 hover:border-primary/50"
              }
            >
              <Icon className="size-9" />
              <span className="mt-6 font-display text-2xl font-bold">{titulo}</span>
              <span className={destaque ? "mt-2 text-sm opacity-85" : "mt-2 text-sm text-muted-foreground"}>
                {texto}
              </span>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
                Continuar <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Historia />
    </PageShell>
  );
}
