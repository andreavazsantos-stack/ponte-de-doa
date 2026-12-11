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
  { id: "n1", instituicao: "Casa Acolher", bairro: "Plano Piloto", categoria: "alimentos", item: "Arroz, feijão e óleo", prioridade: "alta" },
  { id: "n2", instituicao: "Instituto Mãos Dadas", bairro: "Ceilândia", categoria: "higiene", item: "Sabonete, pasta de dente e absorventes", prioridade: "alta" },
  { id: "n3", instituicao: "Lar Esperança", bairro: "Taguatinga", categoria: "roupas", item: "Agasalhos infantis", prioridade: "media" },
  { id: "n4", instituicao: "Projeto Aprender", bairro: "Samambaia", categoria: "escolar", item: "Cadernos e lápis", prioridade: "media" },
  { id: "n5", instituicao: "Casa Acolher", bairro: "Plano Piloto", categoria: "higiene", item: "Fraldas geriátricas", prioridade: "media" },
  { id: "n6", instituicao: "Lar Esperança", bairro: "Taguatinga", categoria: "alimentos", item: "Leite em pó", prioridade: "baixa" },
];

export const PONTOS_APOIO: PontoApoio[] = [
  { id: "p1", nome: "Paróquia São Francisco", bairro: "Plano Piloto", endereco: "EQS 104/105, Bloco C — Asa Sul, Plano Piloto", horario: "Seg a sex, 9h às 17h", recebe: ["alimentos", "roupas", "higiene"] },
  { id: "p2", nome: "Escola Classe Paulo Freire", bairro: "Samambaia", endereco: "QS 312, Conjunto 5 — Samambaia Sul", horario: "Seg a sex, 8h às 12h", recebe: ["escolar", "roupas"] },
  { id: "p3", nome: "Associação de Moradores", bairro: "Ceilândia", endereco: "QNN 18, Conjunto B — Ceilândia Norte", horario: "Sáb, 9h às 13h", recebe: ["alimentos", "higiene", "outros"] },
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

/** Regiões administrativas do Distrito Federal atendidas pela rede. */
export const BAIRROS = [
  "Plano Piloto",
  "Ceilândia",
  "Taguatinga",
  "Samambaia",
  "Gama",
  "Recanto das Emas",
  "Sobradinho",
  "Planaltina",
];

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

/** Instituições parceiras que fazem a ponte: recebem a doação e entregam às pessoas cadastradas nelas. */
export const INSTITUICOES: Instituicao[] = [
  { id: "i1", nome: "Casa Acolher", bairro: "Plano Piloto", telefone: "(61) 3000-1001" },
  { id: "i2", nome: "Instituto Mãos Dadas", bairro: "Ceilândia", telefone: "(61) 3000-1002" },
  { id: "i3", nome: "Lar Esperança", bairro: "Taguatinga", telefone: "(61) 3000-1003" },
  { id: "i4", nome: "Projeto Aprender", bairro: "Samambaia", telefone: "(61) 3000-1004" },
  { id: "i5", nome: "Gama Solidária", bairro: "Gama", telefone: "(61) 3000-1005" },
  { id: "i6", nome: "Semente do Amanhã", bairro: "Planaltina", telefone: "(61) 3000-1006" },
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

export type Campanha = {
  id: string;
  instituicaoId: string;
  instituicaoNome?: string;
  bairro?: string;
  titulo: string;
  categoria: Categoria;
  descricao: string;
  meta: number;
  arrecadado: number;
};

export const CAMPANHAS_INICIAIS: Campanha[] = [
  { id: "c1", instituicaoId: "i4", titulo: "Volta às aulas", categoria: "escolar", descricao: "Cadernos, lápis e mochilas para crianças das famílias cadastradas.", meta: 50, arrecadado: 18 },
  { id: "c2", instituicaoId: "i2", titulo: "Higiene para todos", categoria: "higiene", descricao: "Kits com sabonete, pasta de dente e absorventes.", meta: 80, arrecadado: 52 },
];

/** Campanhas de instituições do bairro escolhido aparecem primeiro. */
export function campanhasProximas(bairro: string | null, campanhas: Campanha[], lista: Instituicao[] = INSTITUICOES) {
  if (!bairro) return campanhas;
  const doBairro = (c: Campanha) => Number((c.bairro ?? lista.find((i) => i.id === c.instituicaoId)?.bairro) === bairro);
  return [...campanhas].sort((a, b) => doBairro(b) - doBairro(a));
}

/** Percentual da meta já arrecadado (0 a 100). */
export function progressoCampanha(c: Campanha): number {
  if (c.meta <= 0) return 0;
  return Math.min(100, Math.round((c.arrecadado / c.meta) * 100));
}
