export const profiles = [
  { id: "casa", name: "Casa da Inovação", themes: ["inclusão digital", "robótica", "tecnologia", "educação", "programação", "inteligência artificial", "empreendedorismo", "computadores", "laboratório", "capacitação", "inovação", "ciência", "divulgação científica", "laboratórios", "empreendedorismo digital", "pesquisa aplicada"], proponent: "Identificar Prefeitura ou OSC autorizada; a Casa é beneficiária potencial." },
  { id: "sepec", name: "Prefeitura / SEPEC", themes: ["desenvolvimento econômico", "empreendedorismo", "inovação", "tecnologia", "capacitação", "modernização", "desenvolvimento territorial", "cooperação", "cidades inteligentes", "transformação digital", "infraestrutura", "desenvolvimento sustentável", "educação", "gestão pública", "economia solidária"], proponent: "Prefeitura de Queimados, sujeita à validação da competência e representação." },
  { id: "vielas", name: "Instituto Vielas", themes: ["educação", "inclusão", "cidadania", "social", "comunitário", "capacitação", "juventude", "tecnologia"], proponent: "Instituto Vielas, sujeito à validação documental e jurídica." },
] as const;

export type ProfileId = typeof profiles[number]["id"];
export interface TriageInput { title: string; eligibilityCriteria?: string | null; naturezaJuridica?: string | null; deadline?: string | null; }

const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const contains = (text: string, term: string) => (" " + text + " ").includes(" " + normalize(term) + " ");

export function assessOpportunity(item: TriageInput, id: ProfileId) {
  const profile = profiles.find(p => p.id === id)!;
  const title = normalize(item.title);
  const matches = profile.themes.filter(theme => contains(title, theme));
  const nature = normalize(item.naturezaJuridica ?? "");
  const municipal = contains(nature, "administração pública municipal");
  const osc = contains(nature, "organização da sociedade civil");
  const legal = id === "casa" ? "proponente a definir" : (id === "sepec" ? municipal : osc) ? "natureza compatível; requisitos pendentes" : "natureza não confirmada para este perfil";
  return { profile: profile.name, matches, thematic: matches.length > 0 ? "Indícios temáticos" : "Tema não identificado", legal, proponent: profile.proponent,
    nextAction: matches.length ? "Localizar o instrumento oficial e confirmar público, despesas e requisitos antes de preparar proposta." : "Verificar o objeto completo antes de priorizar.",
    missing: ["Valor por proposta", "Despesas permitidas", "Documentação exigida", "Critérios de seleção", "Contrapartida"],
  };
}
