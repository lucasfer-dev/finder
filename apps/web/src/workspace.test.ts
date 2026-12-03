import { describe, expect, it } from "vitest";
import { parseWorkspace, track, nextTask, checklist } from "./workspace.js";
describe("Central de candidaturas", () => {
  it("acompanha sem duplicar e preserva o estado existente", () => {
    const item = { id: "source:1", title: "Oportunidade", deadline: "2026-12-31" };
    const rows = track([], item);
    expect(track(rows, item)).toEqual(rows);
    expect(parseWorkspace(JSON.stringify(rows))).toEqual(rows);
  });
  it("descarta armazenamento inválido", () => {
    expect(parseWorkspace("{")).toEqual([]);
    expect(parseWorkspace('[{"id":"1","title":"x","deadline":null,"stage":"inválida","completed":[]}]')).toEqual([]);
  });
  it("indica a próxima tarefa sem inventar exigências do edital", () => {
    const row = { id: "1", title: "x", deadline: null, stage: "Identificada" as const, completed: [0] };
    expect(nextTask(row)).toBe(checklist[1]);
    expect(nextTask({...row, stage: "Submetida"})).toContain("Acompanhar");
  });
});
