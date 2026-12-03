# Operação do Radar
Portal: https://radar-editais-liard.vercel.app
MCP público: https://radar-editais-liard.vercel.app/api/mcp
MCP institucional: https://vkwaqbhqskowhercizwz.supabase.co/functions/v1/radar-institutional-mcp

## Ativação administrativa
No painel Supabase do projeto Radar, configure Authentication > URL Configuration com o portal como Site URL e permita o redirecionamento do portal. Habilite OAuth Server em Authentication > OAuth Server, autorização em /oauth/consent, e Dynamic Client Registration se desejar conexões de clientes compatíveis. A configuração hospedada precisa ser feita por um administrador do projeto.
Cadastre uma conta real e confirme seu e-mail. O proprietário do projeto deve atribuir a primeira função admin somente após confirmar a identidade e instituição. Use o SQL Editor com o UUID confirmado em Authentication > Users:
```sql
insert into public.radar_members(user_id,institution_id,role)
values ('UUID_DO_USUARIO_CONFIRMADO','casa','admin');
```
Use casa, sepec ou vielas conforme a autorização real; não conceda admin indiscriminadamente. Demais usuários solicitam acesso pelo portal.
O MCP institucional necessita OAuth ativo, vínculo institucional e consentimento explícito; agentes não podem ler documentos, aprovar candidaturas, excluir registros ou fazer submissão externa. Revogue acessos no portal. Não cole chaves privadas no ChatGPT ou Claude.

## Coleta e cobertura
O cron radar-transferegov-collector roda a cada 15 min, respeitando o cursor e a janela de atualização. As funções Supabase mantêm as credenciais no servidor. A base só representa programas observados no Transferegov, não todos os editais existentes no Brasil. A curadoria editorial é separada dos dados oficiais. Valide cada instrumento na fonte e confirme vigência, requisitos e elegibilidade.
