# Essência+ — atualização para apresentação
1. Faça backup da pasta atual e do banco (exporte produtos pelo Table Editor). Não apague o repositório nem o projeto Supabase.
2. No Supabase existente, execute TODO o arquivo supabase/upgrade.sql no SQL Editor. Não execute schema.sql novamente: é o script da versão inicial. A migração mantém produtos e usuários existentes.
3. Extraia este ZIP sobre a pasta do repositório local EssencialPlus (onde está .git). Substitua arquivos quando solicitado. Não apague .git.
4. Execute git add . ; git commit -m "Completa modulos de gestao" ; git push (um comando por vez). Confira o deploy na Vercel. Variáveis existentes permanecem.
5. Saia e entre novamente para carregar o papel de usuário.
6. Corrija marcas antigas editando os perfumes e selecionando a marca correta. Estoque de produtos existentes é alterado na aba Estoque, não na edição. Reativação: editar e salvar.
7. Para testar vendedor, crie outro usuário em Authentication > Users com confirmação automática e execute (substitua o email):
UPDATE auth.users SET raw_app_meta_data = coalesce(raw_app_meta_data,'{}'::jsonb) || '{"role":"vendedor"}'::jsonb WHERE email='EMAIL_DO_VENDEDOR';
Não compartilhe senhas. Administrador cria usuários pelo Supabase, não pelo site.

## Testes de aceitação
- Catálogo: filtros por origem/marca, busca, foto HTTPS, volume, produto inativo não aparece.
- Perfumes: criar, editar, desativar, reativar; selecionar marca e trocar origem.
- Marcas: criar marca e verificar seletor.
- Clientes: cadastrar cliente fictício (CPF 11 dígitos, telefone com DDD), editar, rejeitar CPF duplicado. Validação de CPF é de formato, não de dígitos verificadores.
- Estoque: entrada +5, saída -2, rejeitar saída maior que saldo; conferir histórico.
- Venda: escolher cliente, adicionar dois perfumes, conferir total, confirmar pagamento presencial, finalizar. Conferir redução de estoque e histórico. Tentar venda sem confirmação ou sem saldo.
- Vendedor: login separado, cadastrar cliente e venda; não pode alterar produtos, marcas ou estoque manualmente.
- Persistência: atualizar página, sair e entrar, conferir tabelas no Supabase.
- Dashboard: conferir totais do conjunto de registros retornados. Para volumes grandes será necessária paginação/agregação.

Limites: não há checkout online, integração financeira, recuperação de senha pela interface, cancelamento/estorno, ou upload de fotos (URL HTTPS). Movimentações anteriores à migração não são reconstruídas. A migração e a compilação TypeScript com dependências reais precisam ser verificadas no ambiente de implantação. JavaScript passou por verificação de sintaxe.
