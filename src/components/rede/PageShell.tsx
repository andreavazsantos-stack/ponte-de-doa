import { InstitutionAccess } from "./InstitutionAccess";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Heart } from "lucide-react";
import type { ReactNode } from "react";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border/60 bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link to="/" className="flex items-center gap-2 font-display text-sm font-bold sm:text-lg">
            <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
              <Heart className="size-4 fill-current" />
            </span>
            Rede Solidária
          </Link>
          <nav className="hidden items-center gap-4 text-sm font-medium text-muted-foreground md:flex">
            <Link to="/doar" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              Quero doar
            </Link>
            <Link to="/receber" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              Preciso receber ajuda
            </Link>
            <Link to="/instituicoes" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              Instituição mais próxima
            </Link>
          </nav>
          <InstitutionAccess />
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="py-8 text-center text-sm text-muted-foreground">
        💜 Rede Solidária Inteligente — tecnologia e ação comunitária
        <div className="mt-2">
          <Link to="/seguranca" className="underline hover:text-foreground">
            Segurança e privacidade
          </Link>
        </div>
      </footer>
    </div>
  );
}

export function PageIntro({ etiqueta, titulo, texto }: { etiqueta: string; titulo: string; texto: string }) {
  return (
    <div className="max-w-2xl">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Voltar ao início
      </Link>
      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">{etiqueta}</p>
      <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">{titulo}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{texto}</p>
    </div>
  );
}
