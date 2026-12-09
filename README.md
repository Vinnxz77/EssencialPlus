# Essência+ — Vercel
Migração do catálogo Java para TypeScript, com Supabase via HTTPS. Não inclui vendas, clientes ou pagamentos.

1. No Supabase SQL Editor, execute `supabase/schema.sql` em um projeto sem tabela `produtos` conflitante.
2. Em Authentication > Users, crie um usuário com e-mail e senha. No SQL Editor, atribua a função administrativa, substituindo o e-mail:
```sql
update auth.users set raw_app_meta_data = coalesce(raw_app_meta_data,'{}'::jsonb) || '{"role":"admin"}'::jsonb where email = 'SEU_EMAIL';
```
3. Envie os arquivos para um novo repositório GitHub. Importe na Vercel, preset Other. Configure `SUPABASE_URL` (URL HTTPS do projeto) e `SUPABASE_ANON_KEY` (chave anon pública legada ou chave publishable). Não use a senha do PostgreSQL nem a service_role.
4. Deploy. Abra o catálogo, entre na área da equipe com e-mail e senha, cadastre um perfume, edite e desative. Confirme a persistência após recarregar e após novo deploy.
5. Teste acesso sem token à API /api/produtos (401) e usuário sem função admin (403). A sessão expira conforme configuração do Supabase; faça login novamente. Sair remove o token local, não revoga imediatamente um token já emitido.

Validação local opcional: `npm install` e `npx tsc --noEmit`. A implantação e a integração real precisam ser testadas.
