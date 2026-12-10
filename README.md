# Essência+ — Vercel
#Essência+ - Supabase
# Essência+ | Sistema de Gestão de Perfumaria

Sistema web desenvolvido para o gerenciamento de lojas físicas de perfumes, integrando catálogo digital, controle de estoque, cadastro de clientes, vendas e pagamentos presenciais.

## Acesse o sistema

https://essenciaplus.vercel.app/

## Objetivo

Centralizar as operações de uma perfumaria, facilitar o atendimento ao cliente, reduzir erros operacionais e garantir maior controle sobre produtos, estoque e vendas.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Interatividade do front-end |
| TypeScript | Desenvolvimento do back-end e orientação a objetos |
| Node.js | Ambiente de execução da API |
| PostgreSQL | Banco de dados relacional |
| SQL / PLpgSQL | Consultas, funções e regras de negócio |
| Supabase | Banco de dados, autenticação e controle de acesso |
| Vercel | Hospedagem e execução da aplicação |
| GitHub | Versionamento do código-fonte |

## Orientação a objetos

O sistema utiliza conceitos de Programação Orientada a Objetos (POO) no back-end, desenvolvido em TypeScript.

### Classes implementadas

- **Produto:** representa os perfumes, seus atributos e a validação dos dados.
- **Repositorio:** concentra as operações de consulta e persistência dos produtos.
- **Gestao:** concentra as operações relacionadas a clientes, vendas, estoque, marcas e origens.

### Conceitos aplicados

- Classes e objetos.
- Atributos e métodos.
- Construtores.
- Instanciação de objetos.
- Encapsulamento.
- Abstração.
- Separação de responsabilidades.

## Arquitetura do sistema

Cliente → Interface web → API → Supabase → PostgreSQL

A aplicação possui uma arquitetura organizada em camadas, separando a interface, o processamento das requisições e a persistência dos dados.

## Estrutura do projeto

    EssenciaPlus/
    ├── api/
    │   ├── catalogo.ts
    │   ├── gestao.ts
    │   ├── login.ts
    │   └── produtos.ts
    ├── public/
    │   ├── index.html
    │   ├── app.js
    │   ├── login.html
    │   ├── login.js
    │   ├── painel.html
    │   ├── painel.js
    │   └── style.css
    ├── src/
    │   ├── Produto.ts
    │   └── Repositorio.ts
    ├── supabase/
    ├── package.json
    ├── tsconfig.json
    └── vercel.json

## Perfis de acesso

### Cliente

- Consulta ao catálogo público.
- Pesquisa de perfumes.
- Consulta de preços, marcas e origens.
- Compra realizada presencialmente.

### Administrador

- Gerenciamento de perfumes.
- Cadastro e exclusão de marcas e origens.
- Controle e movimentação de estoque.
- Cadastro e edição de clientes.
- Registro e acompanhamento de vendas.
- Consulta de faturamento.
- Exclusão segura de produtos sem vendas vinculadas.

### Vendedor

- Consulta de perfumes e estoque.
- Cadastro e edição de clientes.
- Registro de vendas presenciais.
- Confirmação de pagamentos.
- Consulta ao histórico de vendas.

## Regras de negócio

- O pagamento é realizado presencialmente.
- A venda exige confirmação de recebimento.
- O estoque é atualizado automaticamente após a venda.
- O sistema impede vendas com estoque insuficiente.
- Produtos com vendas vinculadas não podem ser excluídos.
- Marcas com produtos vinculados não podem ser excluídas.
- As funcionalidades são disponibilizadas conforme o perfil do funcionário.

## Modelagem UML

O desenvolvimento foi fundamentado nos diagramas elaborados durante as entregas acadêmicas:

- Diagrama de casos de uso.
- Diagrama de classes.
- Diagrama de atividades.
- Diagrama de sequência.
- Diagrama de objetos.

A implementação combina orientação a objetos, arquitetura em camadas e regras de negócio executadas no banco de dados.

## Equipe de desenvolvimento

- Izlaine Carla Wilhelm
- Luiz Guilherme Diniz
- Vinícius de Freitas Machado

## Informações acadêmicas

**Instituição:** Instituto Federal do Triângulo Mineiro — Campus Paracatu

**Curso:** Tecnologia em Análise e Desenvolvimento de Sistemas

**Disciplina:** Análise e Projetos Orientado a Objetos

**Professora:** Jéssica da Silva Guimarães

**Ano:** 2026

---

Essência+ — Tecnologia aplicada à gestão de perfumarias.
