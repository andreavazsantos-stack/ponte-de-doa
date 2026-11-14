export type Categoria = "alimentos" | "roupas" | "higiene" | "escolar" | "outros";
export type Prioridade = "alta" | "media" | "baixa";

export const CATEGORIAS: { id: Categoria; label: string; emoji: string }[] = [
  { id: "alimentos", label: "Alimentos", emoji: "🥫" },
  { id: "roupas", label: "Roupas", emoji: "👕" },
  { id: "higiene", label: "Produtos de higiene", emoji: "🧴" },
  { id: "escolar", label: "Material escolar", emoji: "📚" },
  { id: "outros", label: "Outros itens", emoji: "📦" },
];

export const PRIORIDADE_LABEL: Record<Prioridade, string> = {
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};

const PESO: Record<Prioridade, number> = { alta: 0, media: 1, baixa: 2 };

export type Necessidade = {
  id: string;
  instituicao: string;
  bairro: string;
  categoria: Categoria;
  item: string;
  prioridade: Prioridade;
};

export type PontoApoio = {
  id: string;
  nome: string;
  bairro: string;
  endereco: string;
  horario: string;
  recebe: Categoria[];
};

export const NECESSIDADES_INICIAIS: Necessidade[] = [
  { id: "n1", instituicao: "Casa Acolher", bairro: "Centro", categoria: "alimentos", item: "Arroz, feijão e óleo", prioridade: "alta" },
  { id: "n2", instituicao: "Instituto Mãos Dadas", bairro: "Vila Nova", categoria: "higiene", item: "Sabonete, pasta de dente e absorventes", prioridade: "alta" },
  { id: "n3", instituicao: "Lar Esperança", bairro: "Jardim das Flores", categoria: "roupas", item: "Agasalhos infantis", prioridade: "media" },
  { id: "n4", instituicao: "Projeto Aprender", bairro: "São José", categoria: "escolar", item: "Cadernos e lápis", prioridade: "media" },
  { id: "n5", instituicao: "Casa Acolher", bairro: "Centro", categoria: "higiene", item: "Fraldas geriátricas", prioridade: "media" },
  { id: "n6", instituicao: "Lar Esperança", bairro: "Jardim das Flores", categoria: "alimentos", item: "Leite em pó", prioridade: "baixa" },
];

export const PONTOS_APOIO: PontoApoio[] = [
  { id: "p1", nome: "Paróquia São Francisco", bairro: "Centro", endereco: "Rua das Acácias, 120 — Centro", horario: "Seg a sex, 9h às 17h", recebe: ["alimentos", "roupas", "higiene"] },
  { id: "p2", nome: "Escola Municipal Paulo Freire", bairro: "São José", endereco: "Av. Brasil, 845 — São José", horario: "Seg a sex, 8h às 12h", recebe: ["escolar", "roupas"] },
  { id: "p3", nome: "Associação de Moradores", bairro: "Vila Nova", endereco: "Rua do Sol, 33 — Vila Nova", horario: "Sáb, 9h às 13h", recebe: ["alimentos", "higiene", "outros"] },
];

/** Ordena necessidades: prioridade alta primeiro. */
export function ordenarPorPrioridade(lista: Necessidade[]): Necessidade[] {
  return [...lista].sort((a, b) => PESO[a.prioridade] - PESO[b.prioridade]);
}

/** Conecta uma doação às necessidades da mesma categoria, mais urgentes primeiro. */
export function conectarDoacao(categoria: Categoria, necessidades: Necessidade[]): Necessidade[] {
  return ordenarPorPrioridade(necessidades.filter((n) => n.categoria === categoria));
}

/** Pontos de apoio que recebem a categoria informada. */
export function pontosParaCategoria(categoria: Categoria, pontos: PontoApoio[] = PONTOS_APOIO) {
  return pontos.filter((p) => p.recebe.includes(categoria));
}

export const BAIRROS = ["Centro", "Vila Nova", "São José", "Jardim das Flores"];

/** Pontos de apoio do bairro escolhido aparecem primeiro; os demais vêm depois. */
export function pontosProximos(bairro: string | null, pontos: PontoApoio[] = PONTOS_APOIO) {
  if (!bairro) return pontos;
  return [...pontos].sort((a, b) => Number(b.bairro === bairro) - Number(a.bairro === bairro));
}
