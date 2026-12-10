const PASSOS = [
  {
    numero: "1",
    titulo: "Quem tem em casa",
    texto: "Roupas, alimentos, produtos de higiene e material escolar que só estão ocupando espaço.",
  },
  {
    numero: "2",
    titulo: "A instituição faz a ponte",
    texto: "Recebe a doação, organiza e guarda. Nada vai para bazar de venda.",
  },
  {
    numero: "3",
    titulo: "Chega em quem precisa",
    texto: "A entrega é feita às pessoas e famílias cadastradas na instituição.",
  },
];

export function Historia() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-secondary/70 p-8 md:p-10">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-6 left-6 font-display text-[7rem] leading-none text-primary/20"
          >
            “
          </span>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Como isso nasceu</p>
          <blockquote className="relative mt-5 font-display text-2xl font-bold leading-snug md:text-[2rem]">
            Todo domingo, no trabalho voluntário, eu via a mesma cena: gente querendo doar, mas sem querer que suas
            coisas fossem para um bazar para venda. O desejo era que aquilo chegasse de verdade a quem precisa.
          </blockquote>
          <p className="mt-6 text-muted-foreground">
            Do outro lado, casas entulhadas de coisas que não se usa mais — e famílias precisando do básico para a
            semana. A Rede Solidária nasceu dessa conversa: tirar o que sobra de quem tem e levar, pelo caminho certo,
            a quem precisa receber.
          </p>
          <p className="mt-6 font-display text-lg font-bold">Andrea Santos</p>
          <p className="text-sm text-muted-foreground">Fundadora da Rede Solidária Inteligente</p>
        </div>

        <div className="rounded-[2rem] border border-dashed border-border/80 bg-card p-8 md:p-10">
          <h2 className="font-display text-xl font-bold md:text-2xl">O caminho de cada doação</h2>
          <ol className="mt-6 space-y-6">
            {PASSOS.map((passo) => (
              <li key={passo.numero} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                  {passo.numero}
                </span>
                <div>
                  <p className="font-semibold">{passo.titulo}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{passo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-7 rounded-2xl bg-accent/60 px-4 py-3 text-sm font-medium text-accent-foreground">
            💜 Nenhuma doação vira mercadoria: ela só existe para chegar a uma pessoa de verdade.
          </p>
        </div>
      </div>
    </section>
  );
}
