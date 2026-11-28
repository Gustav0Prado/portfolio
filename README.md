# Portfólio – Gustavo do Prado

Site pessoal de portfólio, feito com **Vue.js 3, TypeScript e Vite**, com deploy no **GitHub Pages**.

O objetivo é reunir, em uma página só, um resumo profissional, os projetos publicados no GitHub, as tecnologias que uso, minha trajetória e as formas de contato.

## Estado atual

- Header implementado (navegação + apresentação) em `src/components/SiteHeader.vue`.
- Vuetify configurado e usado no header, disponível também para as próximas seções.
- Tema escuro, tipografia e cores centralizados em `src/style.css`.
- As demais seções ainda serão construídas dentro de `src/Home.vue`.

O planejamento das seções está em [`architecture.md`](./architecture.md).

## Design

A referência visual do site está em [`design/`](./design):

- `Portfolio-Design.svg` — layout completo no tema escuro.
- `Portfólio–Estrutura.html` — esqueleto HTML com a estrutura das seções.

As cores e fontes do design estão definidas como variáveis CSS em `src/style.css` (`--bg`, `--accent`, `--line`, `--serif`, etc.), para serem reaproveitadas nas próximas seções.

## Tecnologias

- **[Vue.js 3](https://vuejs.org/):** framework para construção da interface.
- **[TypeScript](https://www.typescriptlang.org/):** tipagem estática no desenvolvimento.
- **[Vite](https://vite.dev/):** servidor de desenvolvimento e build.
- **[Vue Router](https://router.vuejs.org/):** gerenciamento de rotas.
- **[Axios](https://axios-http.com/):** cliente HTTP para consumir APIs, com instâncias configuradas em `src/services/api.ts`.
- **[Tailwind CSS 4](https://tailwindcss.com/):** disponível para estilização; o header atual usa CSS com variáveis.
- **[Vuetify](https://vuetifyjs.com/):** biblioteca de componentes de interface, configurada em `src/plugins/vuetify.ts` com tema escuro alinhado ao design.
- **[Material Design Icons](https://pictogrammers.com/library/mdi/):** ícones disponíveis via `@mdi/font`.

## Pré-requisitos

- [Node.js](https://nodejs.org/) — versão compatível com as dependências do projeto.
- npm, instalado junto com o Node.js.

Para conferir as versões:

```bash
node --version
npm --version
```

## Rodando localmente

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/Gustav0Prado/portfolio
cd portfolio
```

Instale as dependências:

```bash
npm ci
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local, normalmente `http://localhost:5173`. As alterações nos arquivos são refletidas automaticamente no navegador.

## Build

Para verificar os tipos TypeScript e gerar a versão de produção:

```bash
npm run build
```

Os arquivos finais ficam em `dist/`.

Para visualizar localmente a versão compilada:

```bash
npm run preview
```

## Consumo de APIs

As instâncias do Axios ficam em `src/services/api.ts`:

- `api`: instância genérica, sem `baseURL` fixa;
- `githubApi`: aponta para `https://api.github.com`.

Exemplo de uso:

```ts
import { githubApi } from "../services/api";

const { data } = await githubApi.get("/users/Gustav0Prado/repos");
```

A API pública do GitHub, sem autenticação, tem limite de 60 requisições por hora por IP.

## Deploy no GitHub Pages

O deploy é automático: todo push na branch `develop` dispara o workflow `.github/workflows/deploy.yml`, que instala as dependências, roda o build e publica o conteúdo de `dist/` no GitHub Pages.

Também existe o workflow `.github/workflows/frontend.yml`, que roda o build em pushes e pull requests para `develop`.

Para o deploy funcionar:

1. Em **Settings → Pages** do repositório, selecione **GitHub Actions** como fonte.
2. Confira o `base` em `vite.config.ts`. Ele está como `/portfolio/` e deve corresponder ao caminho em que o site será publicado:
   - repositório de projeto: `base: '/nome-do-repositorio/'`;
   - site de usuário (`<usuario>.github.io`): `base: '/'`.

## Estrutura do projeto

```text
.
├── design/                    # SVG e HTML de referência do layout
├── public/
│   └── assets/                # Arquivos estáticos, como a foto do header
├── src/
│   ├── components/
│   │   └── SiteHeader.vue     # Navegação + apresentação
│   ├── plugins/
│   │   └── vuetify.ts         # Configuração do Vuetify e tema escuro
│   ├── services/
│   │   └── api.ts             # Instâncias do Axios
│   ├── types/
│   │   └── vue.d.ts           # Tipagem de propriedades globais do Vue
│   ├── App.vue                # Componente raiz
│   ├── Home.vue               # Página inicial; receberá as próximas seções
│   ├── main.ts                # Ponto de entrada da aplicação
│   ├── router.ts              # Configuração das rotas
│   └── style.css              # Variáveis do tema e estilos globais
├── .github/workflows/         # CI e deploy
├── index.html                 # Documento HTML principal
├── package.json               # Dependências e scripts
├── package-lock.json          # Versões resolvidas das dependências
├── tsconfig.json              # Configuração principal do TypeScript
├── vite.config.ts             # Configuração do Vite
└── tailwind.config.js         # Configuração do Tailwind CSS
```

## Próximos passos

- [x] Header (navegação + apresentação)
- [x] Seção de projetos v1
- [ ] Seção de tecnologias
- [ ] Linha do tempo
- [ ] Seção de contato
- [ ] Rodapé
- [ ] Seção de projetos v2
