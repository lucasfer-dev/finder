import { describe, expect, it } from "vitest";
import { assessOpportunity } from "./institutional-triage.js";

describe("triagem institucional", () => {
  it("identifica tecnologia sem confirmar elegibilidade", () => {
    const result = assessOpportunity({ title: "Educação e tecnologia", naturezaJuridica: "Organização da Sociedade Civil" }, "sepec");
    expect(result.matches).toContain("tecnologia");
    expect(result.legal).toBe("natureza não confirmada para este perfil");
  });
  it("não trata Casa como proponente jurídico", () => {
    expect(assessOpportunity({ title: "Robótica", naturezaJuridica: "Administração Pública Municipal" }, "casa").legal).toBe("proponente a definir");
  });
  it("preserva ausência de informação e evita correspondência parcial", () => {
    const result = assessOpportunity({ title: "Tecnologias", naturezaJuridica: null }, "casa");
    expect(result.matches).toHaveLength(0);
    expect(result.missing).toContain("Valor por proposta");
  });
  it("natureza compatível ainda exige requisitos", () => {
    expect(assessOpportunity({ title: "Educação", naturezaJuridica: "Organização da Sociedade Civil" }, "vielas").legal).toBe("natureza compatível; requisitos pendentes");
  });
});
