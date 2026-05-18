# Coodesh Cypress POM Automation

Projeto de automacao de testes E2E e API com Cypress para validar fluxos criticos do site Automation Exercise usando Page Object Model e boas praticas de Clean Code.

> This is a challenge by [Coodesh](https://coodesh.com/)

## Sobre o projeto

Este projeto foi desenvolvido para automatizar cenarios de validacao de uma aplicacao web, cobrindo fluxos de cadastro, listagem de produtos via API e checkout. A arquitetura separa responsabilidades entre specs, Page Objects, fixtures e utilitarios reutilizaveis, facilitando manutencao, leitura dos testes e evolucao da suite.

## Tecnologias utilizadas

- JavaScript
- Node.js
- Cypress
- ESLint
- Page Object Model
- Fixtures para massa de dados
- Custom commands do Cypress

## Requisitos

Antes de executar o projeto, tenha instalado:

- Node.js 18 ou superior
- npm
- Git

## Instalacao

Clone o repositorio:

```bash
git clone <url-do-repositorio>
cd Coodesh-Project
```

Instale as dependencias:

```bash
npm install
```

## Configuracao

Por padrao, os testes usam a URL:

```text
https://automationexercise.com
```

Essa configuracao fica em `cypress.config.js` e pode ser sobrescrita por variavel de ambiente.

Exemplo no Linux/macOS:

```bash
CYPRESS_BASE_URL=https://automationexercise.com npm run cy:run
```

Exemplo no Windows PowerShell:

```powershell
$env:CYPRESS_BASE_URL='https://automationexercise.com'; npm run cy:run
```

Tambem e possivel configurar uma URL de API separada, se necessario:

```bash
CYPRESS_API_URL=https://automationexercise.com npm run cy:run
```

## Como executar

Executar todos os testes em modo headless:

```bash
npm run cy:run
```

Executar os testes no Google Chrome:

```bash
npm run cy:run:chrome
```

Abrir a interface interativa do Cypress:

```bash
npm run cy:open
```

Executar analise de lint:

```bash
npm run lint
```

Corrigir problemas de lint automaticamente, quando possivel:

```bash
npm run lint:fix
```

## Scripts disponiveis

| Script | Descricao |
| --- | --- |
| `npm run cy:open` | Abre o Cypress em modo interativo |
| `npm run cy:run` | Executa a suite Cypress em modo headless |
| `npm run cy:run:chrome` | Executa a suite Cypress no Chrome |
| `npm run lint` | Valida o padrao de codigo com ESLint |
| `npm run lint:fix` | Aplica correcoes automaticas do ESLint |

## Cenarios automatizados

- Cadastro de usuario com dados gerados dinamicamente
- Consulta da lista de produtos pela API
- Validacao de estrutura e campos obrigatorios dos produtos
- Login de usuario
- Adicao de produtos ao carrinho
- Fluxo de checkout
- Validacao do total do pedido com base na soma dos produtos

## Estrutura do projeto

```text
.
+-- cypress/
|   +-- e2e/                 # Specs de testes E2E e API
|   +-- fixtures/            # Massas de dados usadas nos testes
|   +-- pages/               # Page Objects das telas da aplicacao
|   +-- support/             # Configuracoes globais e comandos customizados
|   +-- utils/               # Helpers, rotas, mensagens e utilitarios
+-- cypress.config.js        # Configuracao principal do Cypress
+-- eslint.config.js         # Configuracao do ESLint
+-- package.json             # Scripts e dependencias do projeto
+-- package-lock.json        # Lockfile das dependencias
+-- .gitignore               # Arquivos e pastas ignorados pelo Git
+-- README.md                # Documentacao do projeto
```

## Padroes adotados

- Page Objects encapsulam interacoes, seletores e validacoes especificas de cada tela.
- Specs descrevem cenarios de negocio com baixo acoplamento aos detalhes da interface.
- Fixtures concentram massas de dados reutilizaveis.
- Utilitarios centralizam rotas, mensagens, formatacao de moeda e tratamento de respostas de API.
- Comandos customizados reduzem repeticao de fluxos comuns.
- ESLint garante consistencia de codigo e regras especificas para Cypress.
- Artefatos gerados por execucoes, como screenshots e videos, ficam fora do versionamento.

## Variaveis de ambiente

| Variavel | Descricao | Valor padrao |
| --- | --- | --- |
| `CYPRESS_BASE_URL` | URL base usada pelos testes E2E | `https://automationexercise.com` |
| `CYPRESS_API_URL` | URL de API opcional para cenarios especificos | vazio |

## .gitignore

O projeto ja possui um `.gitignore` configurado para evitar o versionamento de dependencias, arquivos locais e artefatos gerados durante a execucao dos testes, incluindo:

- `node_modules/`
- `cypress/downloads/`
- `cypress/screenshots/`
- `cypress/videos/`
- `.env`
- logs do npm/yarn

## Observacoes

- O Cypress esta configurado com `viewportWidth` de `1366` e `viewportHeight` de `768`.
- Os testes em modo headless possuem retry configurado para reduzir falhas intermitentes.
- Videos estao desabilitados por padrao em `cypress.config.js`.
- Screenshots de falhas sao gerados pelo Cypress e ignorados pelo Git.

## Autor

Desenvolvido como parte de um challenge da Coodesh.
