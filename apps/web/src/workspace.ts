export const stages = ["Identificada", "Em análise", "Em validação de elegibilidade", "Selecionada", "Em preparação", "Aguardando documentação", "Pronta para submissão", "Submetida", "Aguardando resultado", "Aprovada", "Não aprovada", "Em execução", "Concluída", "Descartada"] as const;
export type Stage = typeof stages[number];
export const checklist = ["Confirmar instrumento oficial", "Validar proponente e elegibilidade", "Conferir documentação", "Validar orçamento e despesas", "Revisar proposta antes da submissão"] as const;
export interface Tracked { id: string; title: string; deadline: string | null; stage: Stage; completed: number[]; }
export const storageKey = "radar-workspace-v1";
export function parseWorkspace(raw: string | null): Tracked[] {
  try {
    const parsed: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((row): row is Tracked => row !== null && typeof row === "object" && typeof row.id === "string" && typeof row.title === "string" && (row.deadline === null || typeof row.deadline === "string") && stages.includes(row.stage) && Array.isArray(row.completed) && row.completed.every((i: unknown) => typeof i === "number" && Number.isInteger(i) && i >= 0 && i < checklist.length));
  } catch { return []; }
}
export function track(rows: Tracked[], item: Pick<Tracked, "id" | "title" | "deadline">): Tracked[] {
  return rows.some(row => row.id === item.id) ? rows : [...rows, { id: item.id, title: item.title, deadline: item.deadline, stage: "Identificada", completed: [] }];
}
export function nextTask(row: Tracked): string {
  if (["Submetida", "Aguardando resultado", "Aprovada", "Não aprovada", "Em execução", "Concluída", "Descartada"].includes(row.stage)) return "Acompanhar situação e registrar a próxima etapa conforme o instrumento.";
  return checklist.find((_, i) => !row.completed.includes(i)) ?? "Revisar condições oficiais e decidir sobre submissão.";
}
