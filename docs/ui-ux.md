# Radar — princípios da interface operacional

## Decisões de design
- Uma página inicial de trabalho, não uma landing page: quatro indicadores acionáveis, recomendações por perfil institucional, prazos e atalhos.
- Hierarquia e densidade moderada: uma cor primária (azul institucional), superfícies neutras, estados semânticos e informação secundária em texto. Sem gradientes decorativos no fluxo principal.
- Revelação progressiva: indicadores gerenciais recolhidos, filtros avançados sob demanda, filtros ativos explícitos e formulário de registro aberto apenas ao cadastrar ou editar.
- Busca global com Ctrl/Cmd+K, ESC para fechar análise/menu, foco visível, rótulos acessíveis, link de salto para conteúdo e redução de movimento.
- Listagem com origem, prazo, situação, proponente/recursos e ações; ordenação por prazo, título ou origem, distinção entre curadoria e API e desfazer arquivamento.
- Painel de análise preserva a lista; telas menores usam painel completo e menu recolhível.
- Nenhuma alteração nas permissões, base de dados ou lógica de elegibilidade.

## Referências
- Nielsen Norman Group — https://www.nngroup.com/articles/complex-application-design/ e https://www.nngroup.com/articles/progressive-disclosure/
- IBM Carbon — https://www.carbondesignsystem.com/building-blocks/core/patterns/filtering e https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines
- Linear — https://linear.app/now/how-we-redesigned-the-linear-ui e https://linear.app/now/behind-the-latest-design-refresh

## Validação manual recomendada
Em desktop, tablet e celular, percorrer: Hoje → recomendação → dossiê → fechar; Explorar → filtrar e ordenar → remover filtro → salvar favorito; Caixa de entrada → arquivar → desfazer; área autenticada → criar/editar registro → cancelar. Testar navegação por teclado e leitura por tecnologia assistiva. A verificação automatizada não substitui esses testes de usabilidade.
