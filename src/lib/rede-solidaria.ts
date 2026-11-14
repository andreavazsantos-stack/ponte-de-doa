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

export type Instituicao = {
  id: string;
  nome: string;
  bairro: string;
  telefone: string;
};

/** Instituições parceiras que fazem a ponte: recebem a doação e entregam à pessoa atendida. */
export const INSTITUICOES: Instituicao[] = [
  { id: "i1", nome: "Casa Acolher", bairro: "Centro", telefone: "(11) 3000-1001" },
  { id: "i2", nome: "Instituto Mãos Dadas", bairro: "Vila Nova", telefone: "(11) 3000-1002" },
  { id: "i3", nome: "Lar Esperança", bairro: "Jardim das Flores", telefone: "(11) 3000-1003" },
  { id: "i4", nome: "Projeto Aprender", bairro: "São José", telefone: "(11) 3000-1004" },
];

/** Instituições do bairro da pessoa aparecem primeiro. */
export function instituicoesProximas(bairro: string | null, lista: Instituicao[] = INSTITUICOES) {
  if (!bairro) return lista;
  return [...lista].sort((a, b) => Number(b.bairro === bairro) - Number(a.bairro === bairro));
}

export type PedidoAjuda = {
  nome: string;
  telefone: string;
  bairro: string;
  pessoas: number;
  itens: Categoria[];
  instituicaoId: string;
  consentimento: boolean;
};

/** Retorna o que falta para o pedido de ajuda poder ser enviado (lista vazia = pode enviar). */
export function pendenciasPedido(p: PedidoAjuda): string[] {
  const faltas: string[] = [];
  if (!p.nome.trim()) faltas.push("Informe o nome.");
  if (p.telefone.replace(/\D/g, "").length < 10) faltas.push("Informe um telefone com DDD.");
  if (!p.bairro) faltas.push("Escolha o bairro.");
  if (!Number.isInteger(p.pessoas) || p.pessoas < 1) faltas.push("Informe quantas pessoas moram na casa.");
  if (p.itens.length === 0) faltas.push("Escolha pelo menos um tipo de item.");
  if (!p.instituicaoId) faltas.push("Escolha a instituição que vai fazer a entrega.");
  if (!p.consentimento) faltas.push("Autorize o envio dos seus dados para a instituição.");
  return faltas;
}
