import { renderToStaticMarkup } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { HomePage } from "./App.js";

describe("HomePage", () => {
  it("apresenta a identidade e o estado de consulta da fonte oficial", () => {
    const queryClient = new QueryClient();
    const html = renderToStaticMarkup(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(html).toContain("Radar de Editais");
    expect(html).toContain("SEPEC");
    expect(html).toContain("Oportunidades abertas / condicionadas");
    expect(html).toContain("Consultando programas com prazo aberto na fonte oficial");
    expect(html).not.toContain("Edital fictício");
    expect(html).toContain("Oportunidades recomendadas");
    expect(html).toContain("Próximos prazos");
    expect(html).toContain("Programas oficiais abertos");
    expect(html).toContain("Ir ao conteúdo");
    expect(html).toContain("Buscar editais");
    expect(html).toContain("Fontes prioritárias");
    expect(html).not.toContain("Equipe e permissões");
    expect(html).not.toContain("Integrações e agentes");
  });
});
