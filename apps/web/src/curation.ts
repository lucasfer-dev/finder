// Curadoria importada do protótipo Radar V9 (30/11/2026). Não é validação jurídica nem atualização automática.
export interface CuratedRecord { id:string; title:string; agency:string; theme:string; value:string; unit:string; deadline:string|null; status:string; profile:string[]; fit:string; description:string; action:string; url:string; year?:number|null; scale?:string; priority?:number }


export const data: CuratedRecord[] = [
{id:'bndes',title:'BNDES Periferias em Rede — 6º ciclo',agency:'BNDES',theme:'Empreendedorismo e inclusão produtiva',value:'R$ 500 mil a R$ 3 mi',unit:'Por subprojeto, com contrapartida',deadline:'2026-12-04',status:'open',profile:['osc'],fit:'Parceria necessária',description:'Fortalecimento de empreendedores e organizações de base periférica urbana.',action:'Contatar instituições proponentes com capacidade de articular uma carteira de pelo menos dez subprojetos. A organização local precisa ter pelo menos dois anos de atuação e estar formalizada na seleção. O projeto principal tem mínimo de R$ 20 milhões; o prazo de 04/12 é da instituição parceira, não necessariamente da seleção local.',url:'https://agenciadenoticias.bndes.gov.br/noticia/BNDES-lanca-6-ciclo-de-chamada-para-apoio-a-projetos-nas-periferias-urbanas/'},
{id:'mcom',title:'Computadores para Inclusão',agency:'Ministério das Comunicações',theme:'Inclusão digital e infraestrutura',value:'Doação de equipamentos',unit:'Não é repasse financeiro nem edital competitivo',deadline:null,status:'continuous',profile:['osc','municipal'],fit:'Solicitação direta a verificar',description:'Equipamentos recondicionados para espaços de acesso coletivo e gratuito à tecnologia.',action:'Confirmar CNPJ ativo, local de instalação, disponibilidade de internet e capacidade de manutenção. Solicitar a doação pelo serviço oficial. Atendimento depende dos requisitos e da disponibilidade.',url:'https://www.gov.br/pt-br/servicos/solicitar-computadores-recondicionados'},
{id:'cnpq',title:'Chamada 34/2026 — Eventos científicos e tecnológicos',agency:'CNPq',theme:'Ciência, educação e inovação',value:'Até R$ 200 mil',unit:'Até R$ 150 mil na linha de eventos não tradicionais',deadline:'2026-12-04',status:'open',profile:['osc','municipal'],fit:'Parceria acadêmica necessária',description:'Apoio a eventos de grande porte, de alcance nacional ou internacional, entre julho de 2027 e junho de 2028.',action:'Consultar instituição acadêmica ou associação científica apta. Uma feira exclusivamente municipal não atende ao alcance exigido. Conferir regras do proponente e linha de enquadramento.',url:'https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-34-2026/chamada-publica-cnpq-N-34-2026'},
{id:'finep',title:'PRONINC 2026 — Economia solidária',agency:'Finep',theme:'Tecnologia e inovação social',value:'R$ 2 mi a R$ 5 mi',unit:'Por proposta; total da chamada R$ 100 mi',deadline:'2027-01-14',status:'conditional',profile:['osc','municipal'],fit:'Cadastro prévio encerrado',description:'Soluções tecnológicas para empreendimentos solidários, incluindo sistemas digitais.',action:'O cadastro institucional encerrou em 17/11/2026. Somente avaliar parceria com ICT e proponente já cadastrados e elegíveis, com incubadora e núcleo de inovação exigidos. Prazo final de proposta: 14/01/2027 às 17h de Brasília.',url:'https://www.finep.gov.br/l/1057230'},
{id:'loterj',title:'Chamamento 001/2026 — Subvenção Social',agency:'LOTERJ',theme:'Salas de inclusão digital e apoio educacional',value:'Até R$ 500 mil',unit:'Por território prioritário',deadline:null,status:'restricted',profile:['osc'],fit:'Queimados fora dos territórios listados',description:'Equipagem de salas para adolescentes de 12 a 18 anos em vulnerabilidade.',action:'Não priorizar para execução em Queimados: os territórios listados são Belford Roxo, Grande Campo Grande, Manguinhos, Santa Cruz e São Gonçalo. Prazo de inscrição não verificado. Monitorar futuras edições.',url:'https://www.loterj.rj.gov.br/edital.php?id=234'}];
data.push(...[{"id": "faperj33", "title": "Edital 33/2026 — Divulgação científica e popularização da ciência", "agency": "FAPERJ", "theme": "Ciência e educação", "value": "Valor a consultar", "unit": "Conforme eixo", "deadline": "2026-11-10", "status": "expired", "profile": ["osc", "municipal"], "fit": "Parceria científica a verificar", "description": "Feiras, olimpíadas, clubes, laboratórios, centros de ciência e eventos no RJ.", "action": "Preparar projeto com instituição científica fluminense; consultar o texto e resultados do edital no catálogo. Monitorar novas edições, sem previsão confirmada.", "url": "https://faperj.br/?id=28.5.7", "year": 2026, "scale": "unknown", "priority": 1}, {"id": "snct26", "title": "Chamada 08/2026 — 23ª SNCT", "agency": "CNPq / MCTI", "theme": "Ciência e educação", "value": "Valor a consultar", "unit": "Conforme linha", "deadline": null, "status": "expired", "profile": ["osc", "municipal"], "fit": "Parceria acadêmica a verificar", "description": "Eventos gratuitos de divulgação científica e tecnológica na Semana Nacional de Ciência e Tecnologia.", "action": "Organizar proposta de oficinas, robótica, programação e mostra científica com parceiros acadêmicos. Monitorar edição seguinte.", "url": "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-08-2026/chamada-publica-cnpq-N-08-2026", "year": 2026, "scale": "unknown", "priority": 1}, {"id": "snct25", "title": "Chamada 11/2025 — 22ª SNCT", "agency": "CNPq / MCTI", "theme": "Ciência e educação", "value": "Valor a consultar", "unit": "Edição histórica", "deadline": null, "status": "expired", "profile": ["osc", "municipal"], "fit": "Parceria acadêmica a verificar", "description": "Atividades abertas de popularização científica em 2025.", "action": "Comparar as regras das edições 2025 e 2026 para planejar futuras propostas.", "url": "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2025/chmadano-11-2025-1/chamada-pop-ciencia-cnpq-mcti-no-11-2025-22a-semana-nacional-de-ciencia-e-tecnologia-snct-2025", "year": 2025, "scale": "unknown", "priority": 2}, {"id": "feiras26", "title": "Chamada 09/2026 — Feiras de Ciências e Mostras Científicas", "agency": "CNPq / MCTI / MEC", "theme": "Ciência e educação", "value": "Valor a consultar", "unit": "Planos bienais", "deadline": null, "status": "expired", "profile": ["osc", "municipal"], "fit": "Proponente acadêmico a verificar", "description": "Apoio a feiras e mostras científicas em escala municipal, estadual ou nacional.", "action": "Planejar ações anuais com escolas e UFRRJ; conferir requisitos da instituição proponente.", "url": "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-09-2026/chamada-publica-cnpq-N-09-2026", "year": 2026, "scale": "unknown", "priority": 1}, {"id": "olimpiadas24", "title": "Chamada 38/2024 — Olimpíadas Científicas", "agency": "CNPq / MCTI / MEC", "theme": "Ciência e educação", "value": "Valor a consultar", "unit": "Edição histórica", "deadline": null, "status": "expired", "profile": ["osc", "municipal"], "fit": "Parceria acadêmica a verificar", "description": "Popularização da ciência e incentivo a carreiras científicas na educação básica.", "action": "Acompanhar novas chamadas para olimpíadas e atividades de robótica.", "url": "https://www.gov.br/cnpq/pt-br/assuntos/popularizacao-da-ciencia/olimpiadas-cientificas", "year": 2024, "scale": "unknown", "priority": 2}, {"id": "mds26", "title": "Credenciamento MDS / Sebrae — Inclusão socioeconômica", "agency": "MDS / Sebrae", "theme": "Empreendedorismo", "value": "Valor a consultar", "unit": "Credenciamento", "deadline": "2026-11-09", "status": "expired", "profile": ["osc", "municipal"], "fit": "Localidades e requisitos a verificar", "description": "Oficinas, mentorias e inclusão produtiva para inscritos no CadÚnico.", "action": "Preparar portfólio do Elas Empreendem e comprovar experiência; acompanhar novas seleções.", "url": "https://www.gov.br/mds/pt-br/noticias-e-conteudos/Noticias/2026/mds-e-sebrae-lancam-edital-para-projetos-de-inclusao-socioeconomica", "year": 2026, "scale": "unknown", "priority": 1}, {"id": "bndes5", "title": "BNDES Periferias Mulheres — 5º ciclo", "agency": "BNDES", "theme": "Empreendedorismo", "value": "Valor a consultar", "unit": "Edição histórica", "deadline": "2026-03-12", "status": "expired", "profile": ["osc"], "fit": "Condições do ciclo a verificar", "description": "Apoio a iniciativas em periferias; edição temática de mulheres.", "action": "Acompanhar os ciclos do BNDES e buscar instituições articuladoras.", "url": "https://www.bndes.gov.br/wps/portal/site/home/onde-atuamos/social/bndes-periferias", "year": 2026, "scale": "unknown", "priority": 1}, {"id": "fundo26", "title": "Edital Geral 2026 — Fortalecendo Direitos", "agency": "Fundo Brasil", "theme": "Direitos e cidadania", "value": "Até R$ 50 mil", "unit": "Por projeto", "deadline": "2026-03-06", "status": "expired", "profile": ["osc"], "fit": "Atuação em direitos humanos exigida", "description": "Fortalecimento institucional de coletivos e organizações que defendem direitos.", "action": "Avaliar aderência real da missão da OSC; não é um edital genérico de cursos.", "url": "https://www.fundobrasil.org.br/edital/geral-2026-fortalecendo-direitos-e-gestando-um-mundo-novo/", "year": 2026, "scale": "small", "priority": 2}, {"id": "digital26", "title": "Direitos Digitais 2026", "agency": "Fundo Brasil", "theme": "Inclusão e direitos digitais", "value": "Até R$ 80 mil ou R$ 160 mil", "unit": "Por projeto, segundo o eixo", "deadline": "2026-05-19", "status": "expired", "profile": ["osc"], "fit": "Atuação comprovada em direitos digitais", "description": "Fortalecimento e incidência em direitos humanos no ambiente digital.", "action": "Avaliar projetos de cidadania digital, segurança e proteção de direitos; comprovar experiência específica.", "url": "https://www.fundobrasil.org.br/edital/direitos-digitais-2026/", "year": 2026, "scale": "medium", "priority": 1}, {"id": "labora26", "title": "Labora — Fortalecendo Trabalhadores Informais 2026", "agency": "Fundo Brasil", "theme": "Empreendedorismo e direitos", "value": "R$ 50 mil a R$ 100 mil", "unit": "Por projeto, conforme eixo", "deadline": null, "status": "expired", "profile": ["osc"], "fit": "Defesa de direitos trabalhistas exigida", "description": "Fortalecimento coletivo de trabalhadores informais e precarizados.", "action": "Somente considerar projeto com defesa explícita de direitos, não apenas capacitação profissional.", "url": "https://www.fundobrasil.org.br/edital/edital-fortalecendo-trabalhadores-informais-na-luta-por-direitos-2026/", "year": 2026, "scale": "medium", "priority": 2}, {"id": "renner26", "title": "Edital Nacional — Inclusão Socioprodutiva de Mulheres", "agency": "Instituto Lojas Renner", "theme": "Empreendedorismo", "value": "Valor a consultar", "unit": "Por projeto", "deadline": "2026-05-18", "status": "expired", "profile": ["osc"], "fit": "Escopo de empregabilidade a verificar", "description": "Geração de renda e trabalho para mulheres de baixa renda.", "action": "Preparar proposta do Elas Empreendem compatível com o escopo temático do instituto.", "url": "https://www.institutolojasrenner.org.br/edital/", "year": 2026, "scale": "unknown", "priority": 1}, {"id": "estacao25", "title": "Chamamento 01/2025 — Estação Juventude", "agency": "Secretaria Nacional de Juventude", "theme": "Juventude e inclusão", "value": "Valor a consultar", "unit": "Convênios 2025–2026", "deadline": null, "status": "expired", "profile": ["municipal"], "fit": "CEU ou centro de referência exigido", "description": "Seleção de 30 propostas para implementação do programa de juventude.", "action": "Mapear equipamentos públicos elegíveis e preparar proposta com a Prefeitura.", "url": "https://www.gov.br/secretariageral/pt-br/juventude/publicacoes/editais/editais-2025/edital-chamamento-publico-n-1-2025-programa-estacao-juventude", "year": 2025, "scale": "unknown", "priority": 1}, {"id": "estacao24", "title": "Estação Juventude — edição 2024", "agency": "Secretaria Nacional de Juventude", "theme": "Juventude e inclusão", "value": "Valor a consultar", "unit": "Convênios 2024–2025", "deadline": null, "status": "expired", "profile": ["municipal"], "fit": "Equipamento público a verificar", "description": "Seleção de 20 propostas para equipamentos de juventude.", "action": "Utilizar o histórico de 2024 e 2025 para planejar o próximo ciclo, se houver.", "url": "https://www.gov.br/cultura/pt-br/assuntos/editais/inscricoes-encerradas/edital-programa-estacao-juventude-1", "year": 2024, "scale": "unknown", "priority": 2}, {"id": "pontos26", "title": "Edital de Pontos de Cultura — PNAB", "agency": "SECEC-RJ", "theme": "Cultura e criatividade", "value": "R$ 200 mil", "unit": "Por projeto", "deadline": "2026-09-10", "status": "expired", "profile": ["osc"], "fit": "Certificação Cultura Viva e 3 anos exigidos", "description": "Formação cultural, mostra e divulgação em comunidades fluminenses.", "action": "Avaliar se jogos, audiovisual ou cultura digital integram a atuação cultural certificada.", "url": "https://cultura.rj.gov.br/edital-de-pontos-de-cultura/", "year": 2026, "scale": "medium", "priority": 2}, {"id": "pontoes26", "title": "Edital de Pontões de Cultura — PNAB", "agency": "SECEC-RJ", "theme": "Cultura e criatividade", "value": "R$ 800 mil/ano", "unit": "Por projeto, durante 3 anos", "deadline": "2026-09-09", "status": "expired", "profile": ["osc"], "fit": "Atuação articuladora e certificação a verificar", "description": "Articulação e capacitação da rede de Pontos de Cultura.", "action": "Avaliar parceria com Pontão certificado; acompanhar próximas seleções.", "url": "https://cultura.rj.gov.br/edital-de-pontoes-de-cultura/", "year": 2026, "scale": "large", "priority": 2}, {"id": "pollination", "title": "Daily Seed Grants", "agency": "The Pollination Project", "theme": "Impacto comunitário", "value": "Até US$ 500", "unit": "Microfinanciamento em dólar", "deadline": null, "status": "continuous", "profile": ["osc"], "fit": "Projeto voluntário e requisitos estritos", "description": "Pequenos projetos comunitários e voluntários.", "action": "Confirmar regras para organizações, orçamento inferior a US$ 10 mil e condições atuais do portal; não presumir elegibilidade institucional.", "url": "https://thepollinationproject.org/funding-eligibility/", "year": null, "scale": "small", "priority": 2}, {"id": "steam26", "title": "Prêmio Nacional Liga STEAM 2026", "agency": "Fundação ArcelorMittal", "theme": "Ciência e educação", "value": "Premiação a consultar", "unit": "Prêmio; não é repasse institucional", "deadline": null, "status": "expired", "profile": ["osc", "municipal"], "fit": "Escola pública e educadores", "description": "Reconhecimento de práticas STEAM em escolas públicas.", "action": "Avaliar parceria com professores da rede pública; acompanhar próxima edição.", "url": "https://ligasteam.com.br/premio-2026", "year": 2026, "scale": "unknown", "priority": 1}, {"id": "lelia26", "title": "Chamada 23/2026 — Programa Lélia Gonzalez", "agency": "CNPq / MIR", "theme": "Pesquisa e inclusão", "value": "Valor a consultar", "unit": "Pesquisa científica", "deadline": "2027-03-01", "status": "open", "profile": ["osc", "municipal"], "fit": "Parceria com pesquisador elegível", "description": "Pesquisas sobre desigualdades étnico-raciais na ciência, educação e sociedade.", "action": "Consultar pesquisador e ICT elegíveis; avaliar pesquisa sobre acesso à tecnologia e desigualdades.", "url": "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-23-2026/chamada-publica-cnpq-N-23-2026", "year": 2026, "scale": "unknown", "priority": 2}, {"id": "cmdca23", "title": "CMDCA Queimados — Chamada Pública 01/2023", "agency": "CMDCA Queimados", "theme": "Juventude e inclusão", "value": "Valor a consultar", "unit": "Registro revogado em 2026", "deadline": null, "status": "revoked", "profile": ["osc"], "fit": "Não disponível para inscrição", "description": "Seleção histórica de projetos de OSCs para crianças e adolescentes; edital revogado.", "action": "Monitorar Diário Oficial municipal e novo chamamento; não utilizar o edital revogado para inscrição.", "url": "https://transparencia.queimados.rj.gov.br/diario_oficial_get_anexo.php?codigo=8027&ocr=s", "year": 2023, "scale": "unknown", "priority": 1}, {"id": "crc24", "title": "Edital 189/2024 — Centros de Recondicionamento de Computadores", "agency": "Ministério das Comunicações", "theme": "Inclusão digital e infraestrutura", "value": "Valor a consultar", "unit": "Termo de colaboração", "deadline": null, "status": "expired", "profile": ["osc"], "fit": "Capacidade de executar CRC a verificar", "description": "Seleção de OSCs para executar o Programa Computadores para Inclusão como CRC.", "action": "Acompanhar novas chamadas para manutenção e formação digital; avaliar estrutura técnica.", "url": "https://www.gov.br/mcom/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/computadores-para-inclusao-1", "year": 2024, "scale": "unknown", "priority": 1}, {"id": "impactarte", "title": "Edital Contínuo de Apoio — Ciclo 2026", "agency": "Instituto Impactarte", "theme": "Impacto comunitário", "value": "Até R$ 150 mil", "unit": "Por projeto ou programa", "deadline": null, "status": "verify", "profile": ["osc"], "fit": "Confirmar no portal do financiador", "description": "Apoio a OSCs com estratégia de impacto e mensuração de resultados.", "action": "A fonte institucional de referência é a FGV. Confirmar o formulário oficial e a disponibilidade atual antes de iniciar proposta.", "url": "https://rededepesquisa.fgv.br/oportunidade-de-financiamento/edital-continuo-de-apoio-instituto-impactarte", "year": 2026, "scale": "medium", "priority": 1}]);
for(const x of data){if(x.id==='lelia26'){x.deadline='2027-03-01';x.status='open';}if(x.id==='faperj33')x.deadline='2026-11-11';if(x.id==='renner26')x.value='Até R$ 220 mil';}
const oldMeta: Record<string, [number | null, string, number]> = {bndes:[2026,"large",1],mcom:[null,"noncash",1],cnpq:[2026,"medium",2],finep:[2026,"large",2],loterj:[2026,"medium",3]};for(const x of data){if(oldMeta[x.id]) [x.year,x.scale,x.priority]=oldMeta[x.id];}

export const eligibilityData: Record<string, string[]> = {"bndes": ["partner", "OSC articuladora de maior porte; Vielas como possível executor local", "Comprovar atuação periférica, território elegível e capacidade do parceiro de coordenar no mínimo dez subprojetos.", "Rede de empreendedorismo digital, capacitação e inclusão produtiva em Queimados.", "Prazo de 04/12 é da proposta articuladora; seleção dos subprojetos não está garantida.", "https://www.bndes.gov.br/wps/portal/site/home/onde-atuamos/social/bndes-periferias"], "mcom": ["direct", "Prefeitura ou Instituto Vielas, com CNPJ ativo", "Cadastro do solicitante, espaço para uso coletivo gratuito, internet, instalação e manutenção.", "Ampliar laboratórios de informática e atendimento de inclusão digital.", "É doação de equipamentos, não dinheiro. Depende de disponibilidade e logística.", "https://www.gov.br/mcom/pt-br/noticias/noticias_alt/2026/julho/ponto-de-inclusao-digital-pid-e-centro-de-recondicionamento-de-computadores-crc-entenda-a-diferenca"], "cnpq": ["partner", "Pesquisador ou organizador habilitado, vinculado a instituição elegível", "Evento de grande porte com alcance nacional ou internacional; comprovar qualificação e regras da instituição promotora.", "Congresso ou encontro de educação tecnológica com UFRRJ, IFRJ e outras instituições.", "Uma feira exclusivamente municipal não se enquadra. Conferir linha, currículo e despesas permitidas.", "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-34-2026/"], "finep": ["partner", "ICT executora e instituição proponente previamente aprovadas", "ICT, incubadora tecnológica de cooperativas populares e núcleo de inovação, conforme edital. Cadastro SISGON previamente aprovado.", "Desenvolver soluções digitais para cooperativas e empreendimentos solidários.", "Cadastro encerrou em 17/11/2026. Só avançar com parceiro já habilitado.", "https://www.finep.gov.br/w/finep-publica-chamada-de-r-100-milh%C3%B5es-para-impulsionar-solu%C3%A7%C3%B5es-tecnol%C3%B3gicas-na-economia-solid%C3%A1ria"], "loterj": ["no", "OSC com execução em um dos territórios listados", "Salas para adolescentes vulneráveis de 12 a 18 anos; aquisição de bens permanentes; território prioritário.", "Laboratório de inclusão digital para adolescentes seria tematicamente compatível.", "Queimados não consta na lista: não candidatar a Casa para execução local nesta edição.", "https://www.loterj.rj.gov.br/noticias/loterj-destina-r-2-5-milhoes-a-projetos-de-inclusao-digital-e-apoio-educacional"], "faperj33": ["partner", "Pesquisador vinculado a instituição de ensino superior ou pesquisa do RJ", "Coordenação científica qualificada e proposta de democratização da ciência; conferir categoria, orçamento e regras do edital.", "Mostra de robótica, programação, ciência e inovação com universidade fluminense.", "Edição encerrada; vínculo acadêmico e habilitação devem ser confirmados na próxima edição.", "https://www.fomentabr.org/call/473"], "snct26": ["partner", "Coordenação elegível conforme CNPq; articular ICT ou instituição de ensino", "Atividades gratuitas e abertas ao público, presenciais ou híbridas, alinhadas à SNCT; conferir requisitos do coordenador e equipe.", "Semana de oficinas de robótica, IA, jogos e experimentos para escolas e comunidade.", "Resultado final publicado em novembro; não aceita nova inscrição.", "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-08-2026"], "snct25": ["partner", "Coordenação habilitada pelo CNPq; parceiro acadêmico a confirmar", "Ver regras históricas, anexos, plano de atividades e gratuidade.", "Usar a edição de 2025 para preparar calendário anual de popularização científica.", "Edição histórica; requisitos de 2027 podem mudar.", "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2025/chmadano-11-2025-1"], "feiras26": ["partner", "Proponente habilitado pelo CNPq; rede municipal e parceiros acadêmicos", "Plano bienal de atividades ao longo do ano letivo, iniciação científica, mobilização escolar e formação.", "Circuito municipal de feiras científicas, robótica e mostras de projetos.", "Edição com resultados publicados; conferir perfil do coordenador antes da próxima chamada.", "https://www.gov.br/cnpq/pt-br/chamadas/resultados-publicados"], "olimpiadas24": ["partner", "Coordenação acadêmica habilitada conforme chamada", "Olimpíada de alcance exigido, atividades científicas e inclusão na educação básica.", "Treinar estudantes locais e integrar olimpíadas nacionais de programação e robótica.", "Uma competição somente interna da Casa não deve ser considerada automaticamente elegível.", "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2024/chamada-ndeg-38-2024/chamada-publica-cnpq-fndct-mcti-mec-capes-ndeg-38-2024-pop-ciencia-olimpiadas-cientificas"], "mds26": ["direct", "Instituto Vielas ou Prefeitura, conforme regras do credenciamento", "Entidade pública ou privada sem fins lucrativos com capacidade técnica comprovada; público inscrito no CadÚnico e requisitos territoriais.", "Elas Empreendem, capacitação digital, mentoria de negócios e geração de renda.", "Credenciamento encerrado em 09/11/2026. Ver anexos e localidades para futuras seleções.", "https://scf3.sebrae.com.br/PortalCf/Licitacoes/Detalhe?Id=15619"], "bndes5": ["verify", "OSC ou parceiro articulador conforme regras específicas do quinto ciclo", "Atuação periférica, empreendedorismo feminino, capacidade financeira e operacional conforme regulamento histórico.", "Fortalecimento de empreendedoras locais e comercialização digital.", "Protocolo encerrado em março; modalidade e condições da próxima chamada não confirmadas.", ""], "fundo26": ["verify", "Instituto Vielas ou coletivo de direitos humanos conforme regulamento", "Atuação real e comprovável em defesa de direitos humanos e fortalecimento democrático.", "Projeto de acesso a direitos e inclusão de populações vulneráveis, se integrado à missão da OSC.", "Cursos de informática isolados não demonstram atuação em defesa de direitos. Edição encerrada.", ""], "digital26": ["no", "OSC ou coletivo especializado em direitos digitais e incidência em políticas públicas", "Experiência em regulação de plataformas, direitos humanos, advocacy ou litigância estratégica.", "Educação digital poderia integrar um projeto de incidência, mas não substituir sua finalidade.", "Oferta de cursos de tecnologia, por si só, não se enquadra no objeto. Edição encerrada.", ""], "labora26": ["verify", "OSC, coletivo, movimento ou sindicato atuante em direitos do trabalho", "Defesa de direitos, proteção social e organização de trabalhadores informais/precarizados.", "Apoiar trabalhadoras informais com acesso a direitos e organização coletiva, se houver atuação comprovada.", "Somente empreendedorismo ou empregabilidade não atende à finalidade de defesa de direitos.", ""], "renner26": ["direct", "Instituto Vielas como OSC, mediante enquadramento", "Projetos para mulheres de baixa renda, geração de trabalho e renda, comprovação institucional e requisitos da seleção.", "Elas Empreendem: capacitação em vendas digitais, gestão de negócios e conexão a mercados.", "Edição encerrada; conferir regras do ecossistema da moda, público e experiência exigida.", "https://www.institutolojasrenner.org.br/editais-abertos/"], "estacao25": ["direct", "Prefeitura de Queimados / SEPEC, com área municipal de juventude", "Implementação em CEU das Artes ou Centro de Referência de Juventude, com habilitação do equipamento e convênio.", "Atendimento de jovens com formação tecnológica, cidadania e orientação profissional.", "A Casa não tem enquadramento como centro de referência comprovado. Edição histórica.", ""], "estacao24": ["direct", "Prefeitura, conforme regras históricas da chamada", "Equipamento público elegível, plano de juventude e requisitos de convênio.", "Articular laboratório de formação digital com Centro de Referência de Juventude.", "Edição encerrada; não presumir que a Casa seja um CEU ou centro de referência.", ""], "pontos26": ["verify", "Instituto Vielas se certificado como Ponto ou Pontão de Cultura", "CNPJ sem fins lucrativos, certificação Cultura Viva e mínimo de três anos de existência e atividade cultural.", "Oficinas de audiovisual, games e cultura digital com atuação cultural comprovada.", "Não foi encontrada confirmação da certificação do Vielas. Edição encerrada.", ""], "pontoes26": ["partner", "Pontão de Cultura habilitado ou OSC que cumpra requisitos específicos", "Articulação em rede, mobilização, troca de experiências e atuação conforme Cultura Viva.", "Integrar uma rede de pontos de cultura com formação em tecnologias criativas.", "Não há comprovação de que a Casa ou Vielas seja Pontão certificado.", "https://cultura.rj.gov.br/governo-do-rio-abre-inscricoes-para-editais-que-selecionam-iniciativas-culturais-em-todo-o-estado/"], "pollination": ["no", "Pessoa ou grupo genuinamente voluntário sem equipe remunerada", "Orçamento do projeto inferior a US$ 10 mil; organização abaixo de US$ 50 mil; sem pessoal remunerado, salvo serviços ocasionais.", "Microprojeto independente de inclusão digital conduzido voluntariamente, se cumprir todas as regras.", "A operação institucional com equipe remunerada não se enquadra como está. Não usar grupo fictício para contornar regras.", "https://thepollinationproject.org/apply/"], "steam26": ["partner", "Escola pública e educadores conforme regulamento do prêmio", "Projeto STEAM realizado na escola pública, com critérios educacionais e temática da edição.", "Parceria com escola municipal para desenvolver projetos de robótica e sustentabilidade.", "A Casa não é automaticamente uma escola pública elegível. Edição histórica.", ""], "lelia26": ["partner", "Pesquisador com instituição de execução habilitada", "Proposta de pesquisa sobre desigualdades étnico-raciais, metodologia, qualificação e requisitos CNPq.", "Pesquisa sobre desigualdade de acesso à tecnologia na Baixada Fluminense.", "Não é financiamento genérico de cursos. Necessita liderança científica e projeto de pesquisa.", "https://www.gov.br/cnpq/pt-br/assuntos/noticias/cnpq-em-acao/cnpq-lanca-nova-edicao-do-programa-lelia-gonzalez-de-fomento-a-producao-de-conhecimento-cientifico-sobre-desigualdades-etnico-raciais-na-ciencia"], "cmdca23": ["no", "OSC habilitada em eventual novo chamamento do CMDCA", "Em nova edição, conferir registro no conselho, finalidade estatutária voltada a crianças/adolescentes, plano de trabalho e certidões.", "Robótica, jogos educativos e cidadania digital para crianças e adolescentes.", "Edital revogado oficialmente; nenhuma inscrição possível por este instrumento.", ""], "crc24": ["verify", "Instituto Vielas se cumprir requisitos de OSC executora de CRC", "Estrutura para recebimento, triagem, manutenção e recondicionamento de equipamentos e formação técnica.", "Criar laboratório de manutenção de computadores e reaproveitamento de eletrônicos.", "A Casa atua como espaço de inclusão digital, o que não comprova estrutura de CRC. Seleção histórica.", ""], "impactarte": ["verify", "Instituto Vielas como associação ou fundação privada, se habilitado", "Teoria da mudança, governança, indicadores, impacto mensurável e plano de trabalho.", "Inclusão digital de jovens e adultos e acompanhamento dos resultados de empregabilidade.", "Fonte consultada é a Rede de Pesquisa FGV, não o regulamento primário; validar inscrição oficial.", "https://conjunta.org/recurso-financeiro/edital-continuo-de-apoio-a-projetos-sociais-ciclo-2026-instituto-impactarte/"]};

export const sources: string[][] = [
['Transferegov','Federal · API pública','https://api-publica.transferegov.gestao.gov.br/discricionarias/docs','Consulta sob demanda'],['CNPq — chamadas abertas','Federal · Ciência','https://www.gov.br/cnpq/pt-br/chamadas/abertas-para-submissao'],['CNPq — resultados','Federal · Histórico','https://www.gov.br/cnpq/pt-br/chamadas/resultados-publicados'],['FAPERJ','Estadual · Pesquisa e inovação','https://faperj.br/?id=28.5.7'],['Finep','Federal · Inovação','https://www.finep.gov.br/chamadas-publicas','Portal oficial · consulta editorial'],['BNDES Periferias','Federal · Desenvolvimento','https://www.bndes.gov.br/wps/portal/site/home/onde-atuamos/social/bndes-periferias'],['Ministério das Comunicações','Federal · Inclusão digital','https://www.gov.br/mcom/pt-br/acesso-a-informacao/participacao-social/assessoria-de-participacao-social-e-diversidade-aspad/editais-de-chamamento-publico'],['MTE — Economia Solidária','Federal · Emprego','https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/economia-solidaria/editais-e-chamamentos-publicos'],['Secretaria Nacional de Juventude','Federal · Juventude','https://www.gov.br/secretariageral/pt-br/juventude/publicacoes/editais','Portal oficial · consulta editorial'],['Fundação Banco do Brasil','Fundação · Tecnologia social','https://fbb.org.br/editais-de-projetos/editais-publicos/'],['Fundo Brasil','Privado · Direitos','https://www.fundobrasil.org.br/nosso-trabalho/apoio-a-sociedade-civil/editais-gerais-e-especificos/editais-especificos/'],['Instituto Lojas Renner','Privado · Mulheres','https://www.institutolojasrenner.org.br/editais-abertos/'],['SECEC-RJ','Estadual · Cultura','https://cultura.rj.gov.br/'],['LOTERJ','Estadual · Subvenção','https://www.loterj.rj.gov.br/'],['Diário Oficial de Queimados','Municipal · Chamamentos','https://www.queimados.rj.leg.br/processo-legislativo/diario-oficial'],['Instituto EDP','Privado · Impacto social','https://edp.com/pt-br/america-do-sul/brasil/instituto-edp'],['Liga STEAM','Privado · Educação','https://www.ligasteam.com.br/'],['The Pollination Project','Internacional · Microapoio','https://thepollinationproject.org/apply/'],['GlobalGiving','Internacional · Captação coletiva','https://training.globalgiving.org/nonprofits/'],['Prosas','Agregador · Editais sociais','https://prosas.com.br/'],['FomentaBR','Agregador · Pesquisa e inovação','https://www.fomentabr.org/'],['Rede de Pesquisa FGV','Agregador · Fomento','https://rededepesquisa.fgv.br/'],['Diário Oficial da União','Federal · Publicações','https://www.in.gov.br/'],['Capta','Agregador · Impacto socioambiental','https://capta.org.br/oportunidades/'],['Mapa das OSC — IPEA','Agregador · Terceiro setor','https://mapaosc.ipea.gov.br/editais']];

export const extraPlans: Record<string, string[]> = {"bndes": ["Mapear instituições articuladoras que já estejam preparando uma carteira; apresentar um resumo de duas páginas com território, experiência e orçamento do subprojeto.", "Comprovar dois anos de atuação periférica, formalização, capacidade de execução e possibilidade de contrapartida.", "Uma trilha de empreendedorismo digital com mentorias, comercialização e acompanhamento de renda das empreendedoras.", "Não enviar uma proposta isolada de R$ 500 mil diretamente ao BNDES: esse é o piso do subprojeto, não do projeto articulador."], "mcom": ["Escolher o CNPJ responsável pelo laboratório e confirmar com a gestão quem ficará com a guarda dos bens. Acessar o serviço com conta Gov.br e encaminhar a solicitação.", "Inventário dos computadores atuais, demanda por turma, rede elétrica, internet, fotos do espaço e plano de manutenção. São materiais preparatórios, não uma lista oficial de anexos.", "Ampliar o número de estações de trabalho para aulas gratuitas, acesso da comunidade e projetos de programação.", "O atendimento depende de estoque e logística do CRC. Manter os equipamentos no local acordado por pelo menos 12 meses e dar destinação adequada aos resíduos."], "cnpq": ["Contatar coordenação científica habilitada e propor um evento que reúna instituições de diferentes regiões, com programação de julho de 2027 a junho de 2028.", "Histórico de eventos, comissão científica, abrangência, programação, público estimado e orçamento compatível com a linha.", "Um congresso de tecnologia e educação com oficinas e apresentações científicas, tendo a Casa como polo local.", "Não confundir a feira municipal da Casa com o evento de porte nacional ou internacional exigido."], "finep": ["Perguntar a uma ICT se ela enviou o cadastro SISGON até 17/11/2026; confirmar incubadora e NIT antes de discutir a proposta.", "Comprovação de estruturas institucionais, cooperativas parceiras, plano técnico, itens orçamentários e documentos do Anexo III.", "Ferramentas digitais para gestão de cooperativas, rastreio de produção, comércio coletivo e formação tecnológica.", "Submissão até 14/01/2027 às 17h. Proposta com mais de 30% dos itens de orçamento inabilitados, em valor, é eliminada."], "loterj": ["Arquivar a chamada e cadastrar alerta para nova edição com Queimados na lista.", "Confirmar a relação de territórios e a idade do público no regulamento futuro.", "Equipar sala de inclusão digital para adolescentes vulneráveis, se a região passar a ser contemplada.", "Não gastar tempo montando candidatura para Queimados nesta edição."], "faperj33": ["Identificar pesquisador em instituição fluminense e discutir uma proposta conjunta para próxima oportunidade.", "Portfólio de divulgação científica, atividades abertas, público, orçamento e cartas de parceria; conferir as categorias do edital.", "Mostra de robótica e ciência itinerante nas escolas de Queimados, com atividades demonstrativas.", "A edição de referência teve prazo anunciado até 10/11/2026; não presumir periodicidade anual."], "snct26": ["Preparar uma agenda gratuita com escolas, pesquisadores e espaços comunitários e acordar quem coordena a inscrição.", "Programação, acessibilidade, plano de divulgação, capacidade de mobilização e requisitos da coordenação.", "Semana de ciência com oficinas de IA, jogos, robótica e experimentos.", "A edição está encerrada; aguardar regras e datas da próxima."], "snct25": ["Comparar o regulamento de 2025 ao de 2026 e anotar mudanças de linhas, valores e público.", "Relatórios de eventos anteriores e registros de participação, sem expor dados pessoais de alunos.", "Modelo de semana científica que possa ser reapresentado e adaptado.", "Não usar o regulamento antigo como regra vigente."], "feiras26": ["Planejar o calendário bienal com Secretaria de Educação, escolas e coordenação científica.", "Plano pedagógico, regulamento de seleção de trabalhos, mobilização de professores e metas de participação.", "Circuito de feiras escolares culminando numa mostra municipal de projetos.", "Confirmar modalidade e coordenador da nova edição antes de solicitar recursos."], "olimpiadas24": ["Escolher uma competição científica existente ou articular proposta com alcance adequado.", "Regras de avaliação, cronograma, formação de mentores, acessibilidade e rede de escolas.", "Turmas preparatórias de lógica, robótica e programação para estudantes.", "Treinar alunos para uma olimpíada não equivale a ser o organizador elegível."], "mds26": ["Consultar a gestão municipal do CadÚnico e mapear localidades e públicos da seleção futura.", "Experiência comprovada de qualificação, plano de atendimento, metodologia e evidências de inclusão produtiva.", "Elas Empreendem com orientação de negócios, ferramentas digitais e acompanhamento de renda.", "Credenciamento não implica contratação nem transferência garantida de recursos."], "bndes5": ["Mapear organizações lideradas por mulheres e parceiros articuladores; acompanhar o resultado do ciclo.", "Histórico de atuação no território, perfil das beneficiárias, indicadores de trabalho e renda.", "Rede local de empreendedoras com capacitação, vendas digitais e acesso a mercados.", "Aguardar nova chamada; os critérios do sexto ciclo não devem ser atribuídos ao quinto automaticamente."], "fundo26": ["Confirmar com a direção do Instituto se existe atuação estatutária e comprovada em defesa de direitos.", "Registros de mobilização, defesa de direitos, governança e resultados, não apenas listas de cursos.", "Cidadania digital e acesso a serviços públicos em uma ação voltada a direitos.", "Não adaptar artificialmente uma atividade comum de informática para parecer defesa de direitos humanos."], "digital26": ["Avaliar parceria com organização que já trabalhe com incidência em direitos digitais.", "Histórico de advocacy, proteção de direitos ou participação em debates públicos de tecnologia.", "Educação sobre segurança e direitos digitais como parte de uma intervenção mais ampla.", "Cursos isolados não atendem ao foco da seleção; edição histórica."], "labora26": ["Articular com coletivos de trabalhadores informais e ouvir necessidades de proteção social.", "Evidências de defesa de direitos, organização coletiva e participação efetiva de trabalhadores.", "Orientação de acesso a direitos e ferramentas de organização coletiva.", "Aumento de vendas, sozinho, não satisfaz o objeto de defesa de direitos do trabalho."], "renner26": ["Verificar se as mulheres atendidas têm perfil e área produtiva compatíveis com o próximo edital.", "Portfólio de atendimento feminino, metas de renda, plano de inserção produtiva e requisitos do setor da moda.", "Formação em vendas digitais, precificação e comercialização para empreendedoras elegíveis.", "Não assumir que qualquer atividade de empreendedorismo feminino é aceita."], "estacao25": ["Identificar com a Prefeitura o equipamento público elegível e a área responsável por políticas de juventude.", "Comprovação de enquadramento do espaço, plano municipal, regularidade e documentação de convênio.", "Trilha de formação tecnológica e orientação profissional para jovens.", "A Casa não está comprovada como CEU das Artes ou Centro de Referência de Juventude."], "estacao24": ["Consultar o instrumento histórico e comparar requisitos com a edição de 2025.", "Documentação do equipamento público e plano de atendimento de juventude.", "Parceria entre laboratório da Casa e equipamento municipal habilitado.", "Não presumir que o mesmo formato será usado na próxima seleção."], "pontos26": ["Consultar a situação do Instituto no Cadastro Nacional de Pontos e Pontões de Cultura.", "Certificação, portfólio cultural e comprovação de tempo de atuação, conforme regulamento.", "Oficinas de audiovisual, jogos e criação digital vinculadas a práticas culturais locais.", "Atuação em tecnologia não comprova certificação cultural."], "pontoes26": ["Identificar rede de Pontos de Cultura e uma organização apta a coordená-la.", "Histórico de articulação de rede, ações de mobilização e certificação correspondente.", "Formação em ferramentas digitais para coletivos culturais da Baixada.", "Ser parceiro de um Pontão não significa poder apresentar proposta em seu nome."], "pollination": ["Não iniciar candidatura institucional; ler regras apenas se surgir iniciativa voluntária independente.", "Demonstrar ausência de equipe remunerada e limites de orçamento no regulamento.", "Pequena oficina voluntária comunitária, se realmente independente e elegível.", "A equipe remunerada da Casa não se enquadra nas condições cadastradas."], "steam26": ["Convidar professores de escola pública a desenvolver e documentar uma prática STEAM.", "Evidências pedagógicas, protagonismo estudantil, aprendizagem e regras de inscrição da escola.", "Projeto de robótica ligado à sustentabilidade e desafios reais do bairro.", "Prêmio reconhece práticas; não tratar como verba garantida para iniciar um laboratório."], "lelia26": ["Procurar pesquisadores com linha de desigualdades étnico-raciais e discutir pergunta de pesquisa.", "Metodologia, coordenação habilitada, plano de dados, ética e instrumentos de avaliação.", "Estudo sobre acesso desigual a formação tecnológica e oportunidades na Baixada.", "Não transferir dados de estudantes sem proteção e fundamento adequado."], "cmdca23": ["Consultar o CMDCA e o Diário Oficial para identificar novo chamamento válido.", "Registro no conselho, plano de proteção integral, estatuto e experiência com crianças e adolescentes.", "Cidadania digital e robótica com atividades seguras para crianças e adolescentes.", "O instrumento de 2023 foi revogado; nenhum protocolo por ele é possível."], "crc24": ["Visitar ou contatar um CRC existente e avaliar capacidade técnica e logística antes de considerar futura chamada.", "Infraestrutura, técnicos, segurança de trabalho, estoque, rastreabilidade e destinação de resíduos.", "Laboratório de recondicionamento com formação de jovens em manutenção de computadores.", "Receber equipamentos como PID não torna a Casa um CRC habilitado."], "impactarte": ["Localizar o regulamento primário ou obter confirmação do financiador antes de preparar inscrição.", "Estatuto, governança, resultados, teoria da mudança e indicadores de impacto.", "Formação digital com indicadores de conclusão, aprendizagem e inserção profissional.", "O registro atual é de fonte secundária; prazo, valor e elegibilidade precisam ser confirmados."]};

export const betterLinks: Record<string, string> = {"bndes": "https://www.bndes.gov.br/periferias", "cnpq": "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-34-2026/", "faperj33": "https://faperj.br/rp/downloads/Edital_FAPERJ_N%C2%BA_33_2026_%E2%80%93_Apoio_%C3%A0_Divulga%C3%A7%C3%A3o_Cient%C3%ADfica_e_Populariza%C3%A7%C3%A3o_da_Ci%C3%AAncia_no_Estado_do_Rio_de_Janeiro.pdf", "crc24": "https://www.gov.br/mcom/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/computadores-para-inclusao-1/SEI_11920082_Edital_189.pdf"};
export const linkKinds: Record<string, string> = {"mcom": "Serviço oficial", "bndes": "Portal oficial do programa", "cnpq": "Chamada oficial e anexos", "finep": "Chamada oficial e anexos", "faperj33": "Edital oficial (PDF)", "crc24": "Edital oficial (PDF)", "olimpiadas24": "Portal oficial do programa", "mds26": "Notícia oficial", "bndes5": "Portal oficial do programa", "renner26": "Portal de editais do instituto", "pollination": "Regras do financiador", "steam26": "Página do prêmio", "cmdca23": "Diário Oficial — registro histórico", "impactarte": "Referência secundária — edital não localizado"};

export const dossiers: Record<string, string[]> = {"bndes": ["O BNDES seleciona instituições articuladoras que estruturam uma carteira de projetos nas periferias. O projeto articulador deve somar pelo menos R$ 20 milhões com contrapartida e reunir no mínimo dez subprojetos. O valor cadastrado é por subprojeto, não uma transferência imediata à Casa.", "O Vielas pode buscar uma articuladora com atuação na Baixada e propor um núcleo de inclusão produtiva: formação em vendas digitais, gestão, ferramentas de IA e apoio continuado a empreendedores. Definir bairros, público, número de negócios acompanhados e resultados de renda.", "Preparar portfólio de atuação territorial, evidências de pelo menos dois anos de trabalho, orçamento preliminar, plano de metas e carta de interesse da articuladora. Perguntar quem será responsável pelo contrato, contrapartida e seleção local.", "O prazo de 04/12 é da chamada principal. Não significa que a Casa possa protocolar diretamente um subprojeto até essa data."], "mcom": ["O programa recupera computadores descartados em centros de recondicionamento (CRCs) e doa equipamentos a Pontos de Inclusão Digital. A solicitação é feita por serviço digital do Gov.br, com análise e atendimento conforme disponibilidade. Não há pagamento em dinheiro.", "Inventariar as máquinas existentes e o déficit por sala. Propor ampliação do laboratório gratuito para cursos de informática, programação e atendimento à comunidade. Definir responsável pela guarda, manutenção e uso compartilhado.", "Acessar o serviço oficial com conta Gov.br; definir se a Prefeitura ou o Vielas será o solicitante e responsável patrimonial; preparar CNPJ, endereço, identificação do representante, justificativa da quantidade, fotos do ambiente e comprovação das condições de instalação. Conferir campos exigidos no formulário.", "Antes de aceitar a doação, verificar os encargos de uso e manutenção, transporte, entrega, patrimônio e relação com o termo de colaboração. Quantidade e data de entrega não são garantidas."], "cnpq": ["O CNPq seleciona propostas de eventos de ciência e tecnologia de alcance nacional ou internacional. O apoio é para a realização do evento, conforme linha e itens financiáveis; não se trata de verba livre para manter um laboratório municipal.", "Articular UFRRJ, IFRJ ou outra instituição habilitada para um congresso de educação tecnológica com programação científica, participação de diferentes estados e atividades abertas na Baixada. A Casa pode oferecer local, oficinas e mobilização.", "Identificar coordenador elegível, instituição responsável, comissão científica, histórico do evento, programação, alcance geográfico, público esperado e orçamento detalhado. Confirmar cadastro e procedimento de envio com o parceiro.", "Uma feira apenas municipal não atende ao alcance dessa chamada. Não transformar artificialmente o evento em nacional só para cumprir o requisito."], "finep": ["A Finep oferece apoio financeiro não reembolsável para desenvolver ou adaptar tecnologias voltadas a empreendimentos econômicos solidários. A proposta passa por habilitação e avaliação de mérito; o financiamento é vinculado às despesas aprovadas. Há regras de contrapartida para convenentes públicos e vedação a financiamento duplicado.", "Construir com uma ICT um piloto de plataforma de comercialização, gestão ou finanças solidárias para cooperativas e associações. A Casa pode apoiar diagnóstico, testes com usuários, capacitação e validação no território.", "Confirmar cadastro SISGON do proponente e da ICT, incubadora e núcleo exigidos. Mapear empreendimentos beneficiados, demanda real, plano de pesquisa e desenvolvimento, entregas, cronograma, orçamento e responsabilidades formais.", "O cadastro institucional encerrou em 17/11/2026. Só investir na proposta atual se o parceiro já estiver habilitado e puder incluir a participação da Casa conforme o instrumento."], "loterj": ["A subvenção seleciona OSCs para equipar ambientes de inclusão digital e apoio educacional em territórios expressamente delimitados. O recurso tem finalidade específica, não sendo uma chamada geral de manutenção institucional.", "Para futura edição, desenhar uma sala de informática para adolescentes vulneráveis, com inventário de bens, turmas gratuitas e plano de acompanhamento escolar. A proposta deve estar vinculada ao território permitido.", "Guardar diagnóstico da demanda de adolescentes, comprovação de atuação da OSC, plano de instalação, cotações de equipamentos e documentos institucionais. Reavaliar se Queimados estiver expressamente listado em nova chamada.", "Não enviar proposta de execução na Casa de Queimados nesta edição: a restrição territorial impede o enquadramento local."], "faperj33": ["A chamada apoia iniciativas de popularização da ciência no estado do Rio de Janeiro, conforme modalidades do edital. A seleção depende do mérito científico, capacidade da equipe e enquadramento institucional; os recursos ficam vinculados ao plano aprovado.", "Propor uma mostra de inovação da Baixada com oficinas de robótica, jogos e IA, experimentos, formação de professores e divulgação dos resultados. A Casa entra como espaço de extensão e articulação comunitária.", "Identificar pesquisador responsável e instituição fluminense, definir categoria, currículo, cronograma de ações, público, orçamento e cartas de parceria. Conferir valores e itens financiáveis na versão oficial.", "Edição encerrada. Preparar proposta-base para eventual nova edição, sem assumir data ou teto de recursos."], "snct26": ["O apoio é direcionado a eventos e atividades de divulgação científica durante a Semana Nacional de Ciência e Tecnologia. As ações devem ser gratuitas e abertas à comunidade, presenciais ou híbridas, conforme a chamada.", "Organizar uma semana com estações de robótica, experimentos, demonstrações de IA e programação de jogos para escolas e moradores. A Casa mobiliza o território e registra atividades; a instituição habilitada coordena a proposta.", "Preparar agenda diária, estimativa de público, acessibilidade, plano de divulgação, parceiros, equipe e orçamento por atividade. Confirmar o tema nacional, datas e requisitos do coordenador quando houver nova chamada.", "Resultados da edição 2026 já publicados. A próxima edição não está garantida."], "snct25": ["É uma edição histórica do financiamento de ações públicas de popularização da ciência. Serve como referência para entender a lógica de seleção, organização do evento e prestação de contas, não como inscrição vigente.", "Usar a experiência de oficinas e eventos da Casa para montar um programa anual de divulgação científica com escolas e parceiros universitários. Comparar a edição de 2025 com a de 2026 antes de definir o projeto.", "Arquivar regulamento, anexos e resultados históricos; montar programação modular, evidências de edições anteriores e lista de parceiros. Revisar tudo quando a próxima chamada for publicada.", "Não reutilizar valores, datas ou condições históricas como se fossem atuais."], "feiras26": ["A chamada financia planos de ação bienais para fortalecer feiras e mostras científicas em âmbito municipal, estadual/distrital ou nacional. As atividades se estendem ao longo do ano letivo, em vez de se limitar ao dia da feira.", "Propor um circuito de ciência e robótica para escolas de Queimados: formação de professores, acompanhamento de projetos de alunos, mostras preparatórias e feira final. A Casa pode ser polo de oficinas e apoio técnico.", "Articular Secretaria de Educação e instituição habilitada; definir plano de dois anos, escolas participantes, metodologia de iniciação científica, calendário, acessibilidade e avaliação. Consultar o modelo estruturado e retificações no portal.", "A edição já teve resultados. Não confundir com chamada de eventos nacionais; aqui a escala municipal é prevista, mas a habilitação do proponente continua necessária."], "olimpiadas24": ["A chamada histórica fomenta olimpíadas científicas e atividades que aproximam estudantes da ciência. Seu foco é a estrutura de uma olimpíada que satisfaça o alcance e as condições previstas, e não uma turma comum de robótica.", "A Casa pode ser polo de preparação de estudantes, apoiar inscrições de escolas e realizar atividades de treinamento para olimpíadas reconhecidas. Uma proposta de organização própria precisa atender à escala prevista.", "Preparar plano pedagógico, participação de escolas, regulamento da competição, critérios de avaliação, logística e instituição acadêmica parceira. Verificar público escolar e regras da próxima chamada.", "A edição de 2024 está encerrada; o treinamento local não implica elegibilidade como organizador financiado."], "mds26": ["O credenciamento busca iniciativas de inclusão socioeconômica, com formação e apoio a pessoas inscritas no CadÚnico. Credenciamento não equivale a contratação imediata ou repasse automático; os termos específicos determinam a execução.", "Estruturar percurso de inclusão produtiva com oficinas de empreendedorismo, orientação financeira, marketing digital e mentoria. Articular assistência social municipal para encaminhamento legítimo do público.", "Documentar experiência, capacidade operacional, plano de atendimento, critérios territoriais, indicadores de renda e continuidade. Verificar regras de acesso ao CadÚnico e proteção de dados pessoais.", "A seleção está encerrada e a elegibilidade territorial e institucional precisa ser confirmada em nova edição."], "bndes5": ["O quinto ciclo foi uma edição temática da iniciativa BNDES Periferias, voltada ao fortalecimento de mulheres. O modelo de apoio deve ser verificado no regulamento desse ciclo; não presumir as mesmas condições do sexto.", "Desenvolver projeto do Elas Empreendem com formação digital, redes de apoio, conexão a mercados e acompanhamento de renda de mulheres periféricas.", "Mapear empreendedoras, comprovar experiência anterior, consolidar indicadores, orçamento e possíveis instituições articuladoras. Usar resultados da edição anterior para entender perfis selecionados.", "Edição encerrada. Monitorar o programa sem assumir que a próxima chamada terá o mesmo tema."], "fundo26": ["O Fundo Brasil seleciona projetos de fortalecimento de organizações e coletivos que atuam na defesa de direitos humanos. O apoio é orientado à missão e à capacidade de atuação, não a qualquer atividade de assistência ou cursos.", "Se houver atuação comprovada nessa agenda, propor cidadania digital para grupos vulnerabilizados, com apoio ao acesso a direitos, encaminhamento e organização comunitária. A atividade tecnológica deve servir ao objetivo de direitos.", "Reunir histórico de defesa de direitos, diagnóstico de violações, metodologia, participação das comunidades, governança e orçamento. Conferir se o proponente precisa de formalização ou organização parceira.", "Apenas oferecer cursos gratuitos não comprova aderência à defesa de direitos humanos."], "digital26": ["O apoio é destinado ao fortalecimento de organizações que defendem direitos no ambiente digital, especialmente incidência sobre tecnologias e plataformas e litigância estratégica. Os tetos variam por eixo e não são cumulativos automaticamente.", "Trabalhar com entidade experiente em direitos digitais para diagnosticar barreiras e violações na Baixada, promover educação crítica e produzir subsídios para incidência sobre plataformas. Cursos de segurança digital podem ser complementares.", "Definir eixo, problema de direitos, estratégia de incidência, experiência comprovável, parceiros especializados, plano de proteção de participantes e orçamento. Verificar regras de litigância e documentação da chamada.", "Aulas de informática ou proteção de senhas, isoladamente, não satisfazem o objetivo regulatório do edital. Edição encerrada."], "labora26": ["O Labora apoia organizações e grupos que fortalecem direitos de trabalhadores informais e precarizados. Os recursos dependem do eixo e de uma proposta orientada à defesa de direitos e organização coletiva.", "Articular grupos de trabalhadoras informais do território para formação sobre direitos, proteção social, riscos das plataformas e apoio coletivo. Ferramentas digitais podem apoiar organização e acesso a informações.", "Comprovar vínculo com trabalhadores, participação deles na formulação, diagnóstico de direitos, parcerias, metas e orçamento. Conferir valores e despesas por eixo.", "Empreendedorismo individual e empregabilidade, sem componente efetivo de defesa de direitos, são insuficientes."], "renner26": ["O instituto seleciona projetos de inclusão socioprodutiva de mulheres de baixa renda. O apoio é vinculado a um plano de trabalho e deve respeitar o recorte temático do edital, inclusive eventual vínculo com a cadeia da moda.", "Adaptar o Elas Empreendem para fortalecer negócios de mulheres em setores efetivamente abrangidos: gestão, precificação, fotografia de produtos, vendas digitais, mentoria e conexão a mercados.", "Preparar evidências de experiência com mulheres de baixa renda, critérios de seleção, parceiros, plano de acompanhamento da renda, orçamento e documentação da OSC. Conferir requisitos setoriais e de contrapartida.", "Edição encerrada. Não presumir que todo curso de empreendedorismo se enquadra; conferir regulamento integral da próxima edição."], "estacao25": ["O chamamento de 2025 selecionou propostas para implementação da Estação Juventude em equipamentos públicos elegíveis. É uma política de atendimento a jovens; a gestão municipal deve observar o instrumento de parceria e o plano de execução.", "A Prefeitura pode articular um Centro de Referência de Juventude ou CEU elegível e incluir a Casa como apoio para formação digital, orientação profissional e atividades de cidadania.", "Confirmar enquadramento do equipamento, titularidade e infraestrutura, responsável municipal, plano de juventude, metas, orçamento e capacidade de manter o serviço. Conferir regras de convênio.", "Não está comprovado que a Casa seja equipamento habilitado. O edital de 2025 está fechado."], "estacao24": ["A edição de 2024 é referência histórica de seleção de equipamentos públicos para políticas de juventude. A oportunidade depende da natureza do equipamento, do proponente público e das condições do instrumento.", "Mapear equipamentos municipais que possam integrar atendimento de juventude e articular formação tecnológica com a Casa, sem confundir o local da atividade com a instituição proponente.", "Reunir inventário de espaços, políticas municipais de juventude, equipes e histórico de atendimento. Comparar com o chamamento de 2025 para preparar eventual nova edição.", "Não há inscrição vigente nesta edição; número de vagas e regras futuras podem mudar."], "pontos26": ["O edital estadual da Cultura Viva/PNAB apoia iniciativas culturais que atendam às condições de certificação e atuação cultural. O financiamento tem finalidade cultural e não é um recurso geral de tecnologia.", "Se o Vielas comprovar atuação cultural habilitada, elaborar oficinas de audiovisual, jogos autorais, memória digital e produção cultural comunitária, com participação de artistas e moradores.", "Verificar certificação Cultura Viva, tempo de existência e atuação, portfólio cultural, equipe, plano de trabalho e despesas. Separar evidências de cultura das de capacitação tecnológica geral.", "Não há confirmação da certificação do Vielas; a edição está encerrada."], "pontoes26": ["Pontões de Cultura têm papel de articulação e apoio a redes de Pontos de Cultura, com formação, intercâmbio e mobilização. O valor anual cadastrado refere-se à modalidade da chamada, não à verba de uma oficina isolada.", "Integrar uma rede cultural liderada por Pontão habilitado e oferecer formação em audiovisual e tecnologia criativa a vários grupos comunitários.", "Mapear pontos culturais, parceiro líder, governança da rede, plano de formação, alcance territorial, indicadores e orçamento. Verificar certificação e condições do instrumento.", "A Casa não é automaticamente um Pontão. Priorizar parceria com organização que comprove o enquadramento."], "pollination": ["O programa internacional concede pequenas doações para iniciativas comunitárias genuinamente voluntárias. A seleção depende de critérios de orçamento, ausência de equipe remunerada e demais regras do financiador.", "Somente um projeto voluntário realmente independente, de escala pequena e com finalidade comunitária poderia avaliar candidatura; por exemplo, uma atividade gratuita pontual de acesso digital.", "Conferir orçamento total do projeto e da organização, ausência de pessoal remunerado e regras de despesas e recebimento. Descrever claramente a equipe e o caráter voluntário.", "Não usar o CNPJ ou a equipe remunerada da Casa para fingir enquadramento. A operação atual não é recomendada para esta oportunidade."], "steam26": ["O prêmio reconhece práticas STEAM em escolas públicas conforme regulamento. Premiação não é necessariamente um edital para custear a criação de um projeto; em geral depende de uma experiência educacional demonstrável.", "Apoiar professores de uma escola municipal na execução de um projeto interdisciplinar de robótica ou sustentabilidade, deixando o protagonismo e a inscrição com a escola elegível.", "Registrar processo pedagógico, aprendizagem, participação dos alunos, evidências do projeto, autorizações e resultados. Conferir categorias, período elegível e regras da edição.", "Não inscrever a Casa como se fosse escola pública. Edição histórica."], "lelia26": ["O CNPq fomenta produção de conhecimento científico sobre desigualdades étnico-raciais. O apoio exige uma proposta de pesquisa com metodologia, relevância científica e liderança habilitada, não a simples oferta de cursos.", "Articular estudo com pesquisadores sobre acesso a tecnologia e oportunidades educacionais na Baixada, com métodos de pesquisa adequados. A Casa pode contribuir com experiência de campo e extensão.", "Definir questão científica, parceiro e coordenador, metodologia, orçamento, plano de dados e avaliação ética quando aplicável. Conferir linha e qualificação exigidas e prazo atualizado.", "Não presumir que dados de alunos possam ser repassados sem base legal e proteção adequada. A participação depende de proponente acadêmico habilitado."], "cmdca23": ["Chamamentos do CMDCA podem selecionar projetos para promoção e defesa dos direitos de crianças e adolescentes. Este instrumento de Queimados foi revogado e serve apenas para entender a política local.", "Preparar para eventual novo chamamento uma proposta de cidadania digital, robótica e jogos educativos para crianças e adolescentes, com proteção integral e envolvimento familiar.", "Verificar registro no CMDCA, estatuto, certidões, experiência de atendimento, plano de trabalho, proteção de menores e orçamento. Consultar o conselho e o Diário Oficial por novas chamadas.", "Revogação impede qualquer inscrição pelo edital de 2023; não existe reabertura presumida."], "crc24": ["O edital histórico selecionou organizações para operar Centros de Recondicionamento de Computadores. Um CRC recebe, tria, recupera e destina equipamentos, além de promover formação; é uma função diferente de receber computadores como PID.", "Avaliar um laboratório de manutenção e reaproveitamento de eletrônicos com técnicos, segurança operacional, gestão de resíduos e formação profissional, possivelmente em parceria com CRC existente.", "Mapear infraestrutura, equipe especializada, fluxo logístico, destinação ambiental, capacidade de armazenamento, plano de formação e regularidade da OSC. Consultar requisitos técnicos de futura seleção.", "Receber computadores não habilita automaticamente a Casa como CRC. A edição de 2024 está encerrada."], "impactarte": ["A oportunidade catalogada indica apoio a projetos sociais de OSCs com foco em impacto. O registro disponível é de uma rede de pesquisa e não substitui o regulamento ou formulário oficial do financiador.", "Desenvolver uma proposta de inclusão digital com teoria da mudança: acesso às aulas, competências adquiridas, conclusão e acompanhamento de emprego ou renda, com metas mensuráveis.", "Confirmar regulamento primário, disponibilidade da inscrição, CNPJ, governança, demonstrações financeiras, teoria da mudança, indicadores e orçamento. Solicitar esclarecimento oficial antes de protocolar.", "Não tratar o valor de referência ou o fluxo contínuo como confirmação de que o ciclo está recebendo propostas."]};

// Curadoria revisada em 03/12/2026 a partir de portais oficiais; não equivale a integração automática.
const additionalOpportunities: CuratedRecord[] = [
  {
    "id": "fep-cidades26",
    "title": "FEP/CAIXA — PPP de iluminação pública e cidades inteligentes (1º ciclo)",
    "agency": "Ministério das Cidades / CAIXA",
    "theme": "Transformação digital urbana e modernização da gestão",
    "value": "Apoio à estruturação",
    "unit": "Estudos e modelagem de PPP, não repasse livre para obras",
    "deadline": "2026-12-04",
    "status": "open",
    "profile": [
      "municipal"
    ],
    "fit": "Prefeitura; requisitos municipais a validar",
    "description": "Seleção federal de municípios interessados em estruturar parcerias para iluminação pública e serviços de cidades inteligentes.",
    "action": "SEPEC: verificar imediatamente os requisitos, população, COSIP e capacidade de assumir obrigações; articular com iluminação pública e procuradoria. Inscrição pelo Portal Concessões CAIXA, se houver condições.",
    "url": "https://www.gov.br/cidades/pt-br/assuntos/noticias-1/noticia-mcid-n-2433",
    "year": 2026
  },
  {
    "id": "faperj39-26",
    "title": "FAPERJ 39/2026 — Infraestrutura dos polos CECIERJ/CEDERJ",
    "agency": "FAPERJ",
    "theme": "Infraestrutura de educação e tecnologia",
    "value": "Consultar edital",
    "unit": "Apoio à infraestrutura de polos específicos",
    "deadline": "2026-12-10",
    "status": "conditional",
    "profile": [
      "municipal"
    ],
    "fit": "Restrito a polos CECIERJ/CEDERJ; articulação a verificar",
    "description": "Chamada publicada em 03/12/2026 para melhoria da infraestrutura de polos CECIERJ/CEDERJ.",
    "action": "Verificar com a Fundação Cecierj se há polo habilitado ou parceiro na região e se existe uma demanda de infraestrutura compatível. A Casa não é automaticamente proponente.",
    "url": "https://faperj.br/?id=28.5.7",
    "year": 2026
  },
  {
    "id": "faperj38-26",
    "title": "FAPERJ 38/2026 — Apoio ao CECIERJ/CEDERJ",
    "agency": "FAPERJ",
    "theme": "Educação a distância e divulgação científica",
    "value": "Consultar edital",
    "unit": "Instituição estadual destinatária do programa",
    "deadline": "2026-12-10",
    "status": "conditional",
    "profile": [
      "municipal"
    ],
    "fit": "Instituição CECIERJ/CEDERJ; não inscrição direta da Casa",
    "description": "Apoio à instituição estadual de educação superior a distância e divulgação científica, com submissão de 03 a 10/12/2026.",
    "action": "Somente articular eventual colaboração institucional com a Fundação Cecierj. Não preparar proposta própria sem habilitação expressa.",
    "url": "https://faperj.br/?id=28.5.7",
    "year": 2026
  },
  {
    "id": "faperj-infralab25",
    "title": "FAPERJ 40/2025 — INFRALAB: ambientes de inovação e laboratórios compartilhados",
    "agency": "FAPERJ",
    "theme": "Laboratórios, empreendedorismo e inovação",
    "value": "Consultar edital histórico",
    "unit": "Infraestrutura de ambientes de inovação",
    "deadline": "2026-03-06",
    "status": "expired",
    "profile": [
      "municipal",
      "osc"
    ],
    "fit": "Histórico; requisitos de ambiente de inovação a validar",
    "description": "Fomento à infraestrutura de ambientes de inovação e laboratórios compartilhados para startups no RJ.",
    "action": "Preparar diagnóstico de equipamentos e laboratórios, parcerias com ICTs e atendimento a startups para eventual nova edição. Não há reabertura confirmada.",
    "url": "https://www.faperj.br/?id=930.7.4",
    "year": 2025
  },
  {
    "id": "faperj-hub25",
    "title": "FAPERJ 04/2025 — HUB RJ STARTUP",
    "agency": "FAPERJ",
    "theme": "Empreendedorismo, tecnologia digital e ambientes de inovação",
    "value": "Consultar edital histórico",
    "unit": "Difusão de ambientes de inovação",
    "deadline": "2025-05-30",
    "status": "expired",
    "profile": [
      "municipal",
      "osc"
    ],
    "fit": "Histórico; natureza do proponente a validar",
    "description": "Programa estadual de apoio à difusão de ambientes de inovação em tecnologia digital.",
    "action": "Mapear empresas e startups locais e estruturar parceiros para eventual edição futura; consultar requisitos do edital anterior.",
    "url": "https://faperj.br/?id=28.5.7",
    "year": 2025
  },
  {
    "id": "faperj-eventos25",
    "title": "FAPERJ 26/2025 — Organização de eventos científicos, tecnológicos e de inovação",
    "agency": "FAPERJ",
    "theme": "Ciência, tecnologia e divulgação científica",
    "value": "Consultar edital histórico",
    "unit": "Eventos no estado do RJ",
    "deadline": "2026-01-22",
    "status": "expired",
    "profile": [
      "municipal",
      "osc"
    ],
    "fit": "Parceria acadêmica a avaliar em nova edição",
    "description": "Edital estadual de apoio a eventos científicos, tecnológicos e de inovação, com prorrogação do prazo até 22/01/2026.",
    "action": "Planejar feira de ciências, programação e robótica junto a uma instituição científica do RJ; acompanhar nova edição sem presumir data.",
    "url": "https://faperj.br/?id=28.5.7",
    "year": 2025
  },
  {
    "id": "faperj-int26",
    "title": "FAPERJ 26/2026 — Bolsa de Inovação Tecnológica (INT)",
    "agency": "FAPERJ",
    "theme": "Pesquisa aplicada, tecnologia e inovação",
    "value": "Bolsas",
    "unit": "Conforme modalidade e edital",
    "deadline": "2026-11-26",
    "status": "expired",
    "profile": [
      "municipal",
      "osc"
    ],
    "fit": "Histórico; vinculação e requisitos do proponente a confirmar",
    "description": "Chamada estadual para bolsa de inovação tecnológica; a submissão encerrou em 26/11/2026, segundo o cronograma oficial.",
    "action": "Acompanhar próximas chamadas de bolsas em parceria com pesquisadores e empresas. Resultado preliminar previsto para 23/12/2026, não nova inscrição.",
    "url": "https://faperj.br/?id=28.5.7",
    "year": 2026
  },
  {
    "id": "cnpq-38-26",
    "title": "CNPq 38/2026 — Ciência, tecnologia e inovação contra violências de gênero",
    "agency": "CNPq",
    "theme": "Pesquisa, tecnologia e proteção de mulheres",
    "value": "Consultar edital",
    "unit": "Projetos de pesquisa",
    "deadline": "2027-03-02",
    "status": "conditional",
    "profile": [
      "municipal",
      "osc"
    ],
    "fit": "Parceria com pesquisa científica; não fomento genérico de cursos",
    "description": "Projetos de pesquisa voltados à prevenção e ao enfrentamento de violências de gênero e feminicídio.",
    "action": "SEPEC e Casa: avaliar cooperação com universidade e rede municipal de proteção às mulheres para pesquisa aplicada, somente se houver projeto aderente e proponente habilitado.",
    "url": "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-38-2026/chamada-publica-cnpq-N-38-2026",
    "year": 2026
  },
  {
    "id": "cnpq-39-26",
    "title": "CNPq/Embrapii 39/2026 — MAI/DAI para inovação",
    "agency": "CNPq / Embrapii",
    "theme": "Pesquisa aplicada, tecnologia e desenvolvimento econômico",
    "value": "Consultar edital",
    "unit": "Formação de mestres e doutores em pesquisa aplicada",
    "deadline": "2027-02-12",
    "status": "conditional",
    "profile": [
      "municipal"
    ],
    "fit": "Unidade Embrapii ou centro credenciado e empresas; parceria a validar",
    "description": "Chamada aberta em 02/12/2026 para projetos de inovação em parceria com o setor empresarial, desenvolvidos em unidades e centros credenciados.",
    "action": "SEPEC: mapear empresas e possíveis parceiros acadêmicos/Embrapii para demandas tecnológicas reais. Não apresentar a Casa ou Prefeitura como proponentes sem previsão no instrumento.",
    "url": "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-39-2026/chamada-publica-cnpq-N-39-2026",
    "year": 2026
  }
];
data.push(...additionalOpportunities.filter(record=>!data.some(existing=>existing.id===record.id)));
sources.push(["Ministério das Cidades / FEP CAIXA","Federal · Projetos municipais e cidades inteligentes","https://www.gov.br/cidades/pt-br/assuntos/noticias-1/noticia-mcid-n-2433","Curadoria editorial · chamamento oficial"],["SECTI-RJ","Estadual · Ciência, tecnologia e inovação","https://www.secti.rj.gov.br/oportunidades","Portal oficial · consulta manual"]);

// Anúncio oficial confirmado em 04/12/2026; instrumento integral ainda não localizado.
data.push({
  "id": "ceperj-faperj-indicadores26",
  "title": "CEPERJ / FAPERJ — Programa de Apoio à Produção de Indicadores Estratégicos do Estado do RJ",
  "agency": "CEPERJ / FAPERJ / SECTI-RJ",
  "theme": "Inteligência artificial, dados, pesquisa aplicada e gestão pública",
  "value": "Bolsas de pesquisa anunciadas; valores não confirmados",
  "unit": "Regulamento integral não localizado em 04/12/2026",
  "deadline": null,
  "status": "verify",
  "profile": [
    "municipal"
  ],
  "fit": "Parceria com pesquisadores e instituições de pesquisa; habilitação ainda não verificada",
  "description": "O lançamento do programa ocorreu em 01/12/2026 na UERJ. Abrange observatório de indicadores estratégicos, laboratório de desenvolvimento de indicadores e inteligência artificial corporativa. O anúncio oficial não confirma prazo de inscrição, valores ou requisitos completos.",
  "action": "SEPEC: avaliar parceria com instituição de pesquisa, incluindo UFRRJ, para indicadores territoriais e dados de gestão de Queimados. Casa: verificar eventual colaboração em soluções tecnológicas e IA. Solicitar o instrumento integral à CEPERJ/FAPERJ antes de propor participação; não presumir elegibilidade.",
  "url": "https://www.secti.rj.gov.br/noticias/secti-rj-firma-acordo-de-cooperacao-com-ceperj-para-a-producao-de-indicadores-estrategicos-do-estado-do-rio",
  "year": 2026
});
linkKinds["ceperj-faperj-indicadores26"]="Anúncio oficial da SECTI-RJ; regulamento pendente de localização";
eligibilityData["ceperj-faperj-indicadores26"]=["verify","Parceria acadêmica a verificar","O anúncio aproxima pesquisadores e instituições de pesquisa da gestão estadual. Os requisitos jurídicos dependem do edital integral.","Indicadores para planejamento municipal e soluções de IA aplicadas a serviços públicos.","Não há prazo, valor por bolsa nem proponente habilitado confirmados no anúncio.","https://www.uerj.br/noticia/ceperj-lanca-na-uerj-plataformas-e-edital-voltados-ao-desenvolvimento-do-estado-do-rio-de-janeiro/"];
sources.push(["CEPERJ","Estadual · Pesquisa, dados e gestão pública","https://www.rj.gov.br/ceperj/","Portal oficial · consulta editorial"]);

// Curadoria de 04/12/2026: anúncios e páginas dos próprios responsáveis. Não representa elegibilidade confirmada.
const decemberOpportunities: CuratedRecord[] = [
  {
    "id": "amplifica-fin26",
    "title": "Amplifica Educação Financeira — seleção nacional de soluções",
    "agency": "Fin / ABBC / ACREFI / Febraban / Zetta / Artemisia",
    "theme": "Educação financeira, inclusão digital e empreendedorismo",
    "value": "Até R$ 500 mil por solução",
    "unit": "Apoio não reembolsável e acompanhamento técnico; até 12 soluções",
    "deadline": "2026-12-04",
    "status": "conditional",
    "profile": [
      "osc"
    ],
    "fit": "Solução existente e proponente elegível; prazo encerra hoje",
    "description": "Apoio nacional para escalar soluções de educação e cidadania financeiras para públicos vulneráveis. Inclui gestão de caixa de microempreendedores, segurança digital e autonomia financeira feminina.",
    "action": "Verificar imediatamente se o Elas Empreendem já executa uma solução comprovável de educação financeira e se uma entidade elegível pode inscrevê-la. Ideias novas e inscrição direta da Prefeitura não estão entre os perfis anunciados. Confirmar horário e formulário no edital.",
    "url": "https://amplificaeduca.com.br/",
    "year": 2026
  },
  {
    "id": "fenae005-26",
    "title": "Fenae — Edital 005 de Responsabilidade Social",
    "agency": "Fenae / Apcefs / Moradia e Cidadania",
    "theme": "Empreendedorismo feminino, educação e inclusão produtiva",
    "value": "Não informado no anúncio público",
    "unit": "Projetos de março de 2027 a dezembro de 2028",
    "deadline": "2027-01-22",
    "status": "conditional",
    "profile": [
      "osc"
    ],
    "fit": "Inscrição futura (14/12/2026); execução por Apcefs e Moradia e Cidadania",
    "description": "Seleção de projetos de educação, inclusão produtiva, empoderamento de mulheres e meninas e segurança alimentar. Todos devem incluir ações de autonomia feminina e prevenção à violência.",
    "action": "Articular com Apcef/RJ e coordenação estadual da Moradia e Cidadania para avaliar o Elas Empreendem. As propostas são executadas conjuntamente por essas instituições; não é inscrição direta da Casa. Inscrições de 14/12/2026 a 22/01/2027; solicitar edital e planilhas aos parceiros.",
    "url": "https://www.fenae.org.br/portal/fenae-portal/fenae-lanca-edital-005-para-apoiar-projetos-de-transformacao-social-em-todo-o-pais-8A80808EA1CD478E01A2331B20C07491-00.htm",
    "year": 2026
  },
  {
    "id": "labora27",
    "title": "Labora 2027 — Fortalecendo trabalhadores informais na luta por direitos",
    "agency": "Fundo Brasil de Direitos Humanos",
    "theme": "Empreendedorismo, trabalho digno e inclusão produtiva",
    "value": "R$ 50 mil a R$ 100 mil por proposta",
    "unit": "Até 25 apoios de até 12 meses; condições específicas por eixo",
    "deadline": "2027-02-05",
    "status": "conditional",
    "profile": [
      "osc"
    ],
    "fit": "Somente organizações, coletivos e movimentos sociais elegíveis; governo excluído",
    "description": "Apoio a organizações brasileiras que defendem direitos de trabalhadores informais e precarizados, proteção social e trabalho digno. Cursos de empreendedorismo isolados não atendem automaticamente ao objeto.",
    "action": "Verificar se existe uma organização social parceira com atuação comprovada em direitos do trabalho e participação do público-alvo. A Prefeitura não pode concorrer. Inscrição até 05/02/2027 às 18h de Brasília; tira-dúvidas em 19/01.",
    "url": "https://www.fundobrasil.org.br/edital/edital-fortalecendo-trabalhadores-informais-na-luta-por-direitos-2027/",
    "year": 2026
  },
  {
    "id": "glocal16-27",
    "title": "Glocal Aceleradora — 16º ciclo de aceleração de projetos sociais",
    "agency": "Glocal Aceleradora",
    "theme": "Inovação social, educação, empreendedorismo e gestão de projetos",
    "value": "Aceleração gratuita",
    "unit": "Bolsa de 100% para participação; não é promessa de repasse financeiro",
    "deadline": "2027-02-10",
    "status": "conditional",
    "profile": [
      "osc"
    ],
    "fit": "Projeto em funcionamento, três responsáveis e disponibilidade de 6h semanais",
    "description": "Formação e mentoria em estratégia, gestão jurídica e contábil, comunicação e captação para iniciativas sociais existentes. Organizações de fora de SP podem acompanhar online.",
    "action": "Avaliar projeto social parceiro já em execução, com três responsáveis disponíveis. Confirmar no edital a natureza institucional aceita antes de inscrever. Inscrição até 23h59 de 10/02/2027; aceleração de março a julho.",
    "url": "https://aceleradora.glocal.org.br/acelerados",
    "year": 2026
  },
  {
    "id": "cnpq-capes30-26",
    "title": "CNPq/CAPES 30/2026 — MAI/DAI",
    "agency": "CNPq / CAPES",
    "theme": "Pesquisa aplicada, inovação e desenvolvimento tecnológico",
    "value": "Consultar chamada e modalidades de bolsas",
    "unit": "Pesquisa acadêmica em parceria com empresas",
    "deadline": "2026-12-11",
    "status": "conditional",
    "profile": [
      "municipal",
      "osc"
    ],
    "fit": "Universidade e empresas parceiras; não é captação municipal direta",
    "description": "Apoia pesquisas de mestrado e doutorado voltadas à inovação em cooperação entre universidades e empresas. É uma chamada distinta da CNPq/Embrapii 39/2026.",
    "action": "SEPEC: identificar universidade habilitada com proposta em preparação e empresas de Queimados com demandas tecnológicas concretas. Casa: avaliar colaboração como ambiente de articulação. Não presumir elegibilidade como proponente.",
    "url": "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-30-2026/chamada-publica-cnpq-N-30-2026",
    "year": 2026
  },
  {
    "id": "faperj-it27-26",
    "title": "FAPERJ 27/2026 — Bolsa de Iniciação Tecnológica (IT)",
    "agency": "FAPERJ",
    "theme": "Tecnologia, formação de estudantes e ambientes promotores de inovação",
    "value": "Bolsas; consultar edital",
    "unit": "Iniciação tecnológica para graduação em projetos de PD&I",
    "deadline": "2026-11-26",
    "status": "expired",
    "profile": [
      "municipal",
      "osc"
    ],
    "fit": "Histórico; verificar habilitação de ambiente promotor de inovação em próxima edição",
    "description": "Programa de formação de graduandos em PD&I, com atuação em projetos de ICTs, IES, ambientes promotores de inovação e empresas de pequeno e médio porte.",
    "action": "Preparar portfólio de projetos de inovação e articulação com universidades para futuras chamadas. Submissões encerradas; resultado preliminar previsto para 23/12/2026, não reabertura.",
    "url": "https://faperj.br/?id=28.5.7",
    "year": 2026
  },
  {
    "id": "faperj-centelha12-26",
    "title": "FAPERJ 12/2026 — Centelha 3 RJ",
    "agency": "FAPERJ",
    "theme": "Startups, empreendedorismo e inovação tecnológica",
    "value": "Consultar instrumento histórico",
    "unit": "Apoio à geração de empreendimentos inovadores",
    "deadline": "2026-07-22",
    "status": "expired",
    "profile": [
      "municipal",
      "osc"
    ],
    "fit": "Histórico de seleção de empreendimentos; Casa como articuladora de potenciais participantes",
    "description": "Programa de apoio a ideias e empreendimentos inovadores no RJ. O ingresso na primeira fase terminou em julho e a segunda fase encerrou em outubro.",
    "action": "Mapear empreendedores e startups locais, oferecer preparação para próximas edições e acompanhar resultado final previsto para 17/12/2026. Não divulgar como inscrição aberta.",
    "url": "https://faperj.br/?id=28.5.7",
    "year": 2026
  }
];
data.push(...decemberOpportunities.filter(record=>!data.some(existing=>existing.id===record.id)));

linkKinds["amplifica-fin26"]="Portal oficial do programa e link para edital";
linkKinds["fenae005-26"]="Anúncio oficial da Fenae; edital e formulários distribuídos aos parceiros";
linkKinds["labora27"]="Edital integral publicado pelo Fundo Brasil";
linkKinds["glocal16-27"]="Página oficial da seleção com edital e formulário";
linkKinds["cnpq-capes30-26"]="Página oficial do CNPq com chamada e anexos";
linkKinds["faperj-it27-26"]="Catálogo oficial FAPERJ com instrumento e cronograma";
linkKinds["faperj-centelha12-26"]="Catálogo oficial FAPERJ com instrumento e cronograma";
eligibilityData["amplifica-fin26"]=["partner","Entidade elegível parceira","Startups, instituições sem fins lucrativos, universidades e centros de pesquisa com solução existente.","Educação financeira digital e autonomia de empreendedoras.","Prazo em 04/12/2026; confirmar hora e comprovação de funcionamento.",""];
eligibilityData["fenae005-26"]=["partner","Apcef e Moradia e Cidadania","Execução conjunta das instituições responsáveis. Inscrição começa 14/12/2026.","Ações de inclusão produtiva e educação com autonomia feminina.","Não há candidatura municipal direta confirmada; solicitar instrumento aos parceiros.",""];
eligibilityData["labora27"]=["partner","Organização social ou coletivo elegível","Organizações governamentais são excluídas. Exige atuação e vínculo com trabalhadores informais.","Ações de direitos e proteção social vinculadas a trabalho digno.","Capacitação genérica não basta; verificar parceiro e requisitos completos.",""];
eligibilityData["glocal16-27"]=["partner","Projeto social existente com equipe elegível","Três responsáveis e pelo menos seis horas por semana. Conferir instrumento.","Fortalecimento de iniciativas sociais e captação.","Aceleração gratuita não equivale a financiamento direto.",""];
eligibilityData["cnpq-capes30-26"]=["partner","Universidade em parceria com empresas","Consultar chamada e anexos do CNPq para requisitos de coordenação.","Pesquisa aplicada a necessidades empresariais locais.","Casa e SEPEC não são automaticamente proponentes.",""];
eligibilityData["faperj-it27-26"]=["verify","Ambiente de inovação ou parceiro acadêmico a validar","Edição encerrada em 26/11/2026.","Formação tecnológica e pesquisa aplicada.","Não há nova edição confirmada.","https://www.faperj.br/?id=1115.7.1"];
eligibilityData["faperj-centelha12-26"]=["verify","Empreendedores; requisitos na edição futura","Inscrição de novas ideias encerrada em 22/07/2026.","Preparação de startups e empreendedores de Queimados.","Resultado não é reabertura de inscrições.",""];
sources.push(["Amplifica Educação Financeira","Nacional · Educação financeira e inovação social","https://amplificaeduca.com.br/","Consulta editorial · programa oficial"],["Fenae","Nacional · Inclusão produtiva e educação","https://www.fenae.org.br/","Consulta editorial · portal oficial"],["Glocal Aceleradora","Nacional · Aceleração social","https://aceleradora.glocal.org.br/acelerados","Consulta editorial · seleção oficial"]);

// Fontes verificadas em 04/12/2026. Diretório de descoberta, não integração ativa nem anúncio de edital vigente.
const discoverySources: string[][] = [
  [
    "Ministério das Cidades — chamamentos",
    "Federal · Cidades inteligentes e apoio municipal",
    "https://www.gov.br/cidades/pt-br/acesso-a-informacao/participacao-social/editais-de-chamamento-publico",
    "Prioritária SEPEC · portal oficial · consulta editorial"
  ],
  [
    "BNDES Conexões",
    "Federal · Fomento não reembolsável e desenvolvimento territorial",
    "https://conexoes.bndes.gov.br/",
    "Prioritária Casa / SEPEC · seleções e iniciativas; confirmar cada edital"
  ],
  [
    "MEMP — editais",
    "Federal · Microempresas, MEI e empreendedorismo",
    "https://www.gov.br/memp/pt-br/acesso-a-informacao/editais",
    "Prioritária SEPEC · portal oficial · consulta editorial"
  ],
  [
    "MDIC — chamamentos",
    "Federal · Desenvolvimento produtivo e competitividade",
    "https://www.gov.br/mdic/pt-br/centrais-de-conteudo/publicacoes/chamamento-publico",
    "Prioritária SEPEC · portal oficial · consulta editorial"
  ],
  [
    "MDS — chamamentos",
    "Federal · Inclusão produtiva e assistência social",
    "https://www.gov.br/mds/pt-br/servicos/modalidade-de-licitacoes/chamamento-publico",
    "Prioritária Casa / SEPEC · portal oficial · consulta editorial"
  ],
  [
    "CAPES — editais e resultados",
    "Federal · Formação e pesquisa",
    "https://www.gov.br/capes/pt-br/assuntos/editais-e-resultados-capes",
    "Parcerias acadêmicas · portal oficial · consulta editorial"
  ],
  [
    "Sebrae RJ — Boletim de Oportunidades",
    "Agregador institucional · Empreendedorismo e inovação",
    "https://sites.rj.sebrae.com.br/clickfinancas/conteudos-digitais/boletim-de-oportunidades/editais?layout=default",
    "Prioritária SEPEC · agregador; validar no órgão financiador"
  ],
  [
    "Sebrae RJ — programas de apoio",
    "Agregador institucional · Aceleração e apoio a negócios",
    "https://sites.rj.sebrae.com.br/clickfinancas/conteudos-digitais/boletim-de-oportunidades/programas-de-apoio-e-aceleracao",
    "Apoio a empreendedores locais · não pressupõe repasse à Prefeitura"
  ],
  [
    "Firjan — Radar de Recursos",
    "Agregador institucional · Fomento à inovação e indústria",
    "https://www.firjan.com.br/firjan/empresas/competitividade-empresarial/captacao-de-recursos-para-projetos/radar-de-recursos/",
    "Prioritária SEPEC · validar cada chamada na fonte primária"
  ],
  [
    "CECIERJ — seleções",
    "Estadual · Educação científica e extensão",
    "https://inscricao.cecierj.edu.br/editais/",
    "Parcerias e formação · também contém seleções individuais"
  ],
  [
    "UFRRJ — editais de extensão",
    "Regional · Extensão universitária e projetos comunitários",
    "https://portal.ufrrj.br/category/extensao/editais-extensao/",
    "Prioritária Casa · parceiro acadêmico; muitos editais são internos"
  ],
  [
    "UFRRJ — Escola de Extensão",
    "Regional · Cursos e extensão universitária",
    "https://institucional.ufrrj.br/eext/editais/",
    "Parceria acadêmica · verificar requisitos institucionais"
  ],
  [
    "Receita Federal — destinação de mercadorias",
    "Federal · Doação e incorporação de bens apreendidos",
    "https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/leilao",
    "Prioritária Casa · equipamentos sujeitos a disponibilidade e habilitação; não é fomento financeiro"
  ],
  [
    "Diário Oficial do Estado do RJ",
    "Estadual · Chamamentos, retificações e resultados",
    "https://www.ioerj.com.br/portal/modules/conteudoonline/busca_do.php?acao=busca",
    "Fonte primária de publicação · pesquisa editorial"
  ],
  [
    "Querido Diário — API pública",
    "Agregador aberto · Diários oficiais do Executivo municipal",
    "https://docs.queridodiario.ok.org.br/pt-br/latest/utilizando/api-publica.html",
    "API documentada · integração pendente; verificar cobertura de Queimados"
  ],
  [
    "PNCP — dados abertos",
    "Federal · Compras públicas e contratação de inovação",
    "https://www.gov.br/pncp/pt-br/acesso-a-informacao/copy_of_dados-abertos",
    "API documentada · integração pendente; contratações não são editais de fomento"
  ]
];
sources.push(...discoverySources.filter(([name])=>!sources.some(existing=>existing[0]===name)));

sources.push(["Diário Oficial de Queimados — Dados Abertos","Municipal · API oficial","https://dados.queimados.rj.gov.br/diario-oficial/","API documentada · consulta sem registros nos meses testados; integração pendente"]);
