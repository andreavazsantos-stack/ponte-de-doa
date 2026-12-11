import { describe, expect, it } from "vitest";
import {
  instituicoesProximas,
  pendenciasPedido,
  type PedidoAjuda,
  NECESSIDADES_INICIAIS, conectarDoacao, ordenarPorPrioridade, pontosParaCategoria, pontosProximos } from "./rede-solidaria";

describe("Rede Solidária", () => {
  it("conecta uma doação apenas às necessidades da mesma categoria", () => {
    const r = conectarDoacao("higiene", NECESSIDADES_INICIAIS);
    expect(r.map((n) => n.id)).toEqual(["n2", "n5"]);
  });

  it("mostra necessidades de prioridade alta antes de média e baixa", () => {
    const r = ordenarPorPrioridade(NECESSIDADES_INICIAIS).map((n) => n.prioridade);
    expect(r).toEqual(["alta", "alta", "media", "media", "media", "baixa"]);
  });

  it("indica só os pontos de apoio que recebem o tipo de item", () => {
    expect(pontosParaCategoria("escolar").map((p) => p.id)).toEqual(["p2"]);
  });

  it("mostra primeiro o ponto de apoio do bairro escolhido", () => {
    expect(pontosProximos("Ceilândia")[0]?.id).toBe("p3");
  });
});

const pedidoOk: PedidoAjuda = {
  nome: "Maria Silva",
  telefone: "(11) 98888-7777",
  bairro: "Plano Piloto",
  pessoas: 4,
  itens: ["alimentos"],
  instituicaoId: "i1",
  consentimento: true,
};

describe("Pedido de ajuda", () => {
  it("sugere primeiro a instituição do bairro da pessoa", () => {
    expect(instituicoesProximas("Samambaia")[0]?.nome).toBe("Projeto Aprender");
  });

  it("aceita um pedido completo", () => {
    expect(pendenciasPedido(pedidoOk)).toEqual([]);
  });

  it("exige escolher a instituição que fará a entrega", () => {
    expect(pendenciasPedido({ ...pedidoOk, instituicaoId: "" })).toEqual([
      "Escolha a instituição que vai fazer a entrega.",
    ]);
  });

  it("exige autorização para enviar os dados à instituição", () => {
    expect(pendenciasPedido({ ...pedidoOk, consentimento: false })).toEqual([
      "Autorize o envio dos seus dados para a instituição.",
    ]);
  });
});

import { campanhasProximas, progressoCampanha, CAMPANHAS_INICIAIS } from "./rede-solidaria";
describe("campanhas", () => {
  it("mostra primeiro campanhas do bairro", () => {
    expect(campanhasProximas("Ceilândia", CAMPANHAS_INICIAIS)[0]?.id).toBe("c2");
  });
  it("calcula progresso sem passar de 100", () => {
    const primeira = CAMPANHAS_INICIAIS[0];
    if (!primeira) throw new Error("Campanha de exemplo ausente");
    expect(progressoCampanha({ ...primeira, meta: 50, arrecadado: 25 })).toBe(50);
    expect(progressoCampanha({ ...primeira, meta: 10, arrecadado: 30 })).toBe(100);
  });
});
