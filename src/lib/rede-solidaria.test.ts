import { describe, expect, it } from "vitest";
import { NECESSIDADES_INICIAIS, conectarDoacao, ordenarPorPrioridade, pontosParaCategoria, pontosProximos } from "./rede-solidaria";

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
    expect(pontosProximos("Vila Nova")[0]?.id).toBe("p3");
  });
});
