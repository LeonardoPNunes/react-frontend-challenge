# INSTRUCTIONS

## Projeto escolhido

O projeto implementado foi o **Libris**, um gerenciador de biblioteca pessoal com busca na Google Books API e estante virtual local.

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Copie o arquivo de ambiente se quiser customizar a URL base da API:

```bash
copy .env.example .env
```

3. Rode em desenvolvimento:

```bash
npm run dev
```

4. Para validar build:

```bash
npm run build
```

5. Para rodar testes:

```bash
npm run test
```

## Stack utilizada

- React 19 + TypeScript strict + Vite
- TanStack Query
- Zustand
- TanStack Router
- TailwindCSS + componentes no padrão Shadcn/ui
- React Hook Form + Zod
- TanStack Form para filtros
- TanStack Table na estante
- Vitest + React Testing Library

## Fluxo Git sugerido

- Branch principal de implementação: `feature/libris-impl`
- Commits por módulo, por exemplo:
  - `feat:(setup) scaffold inicial do projeto`
  - `feat:(auth) adiciona autenticacao simulada`
  - `feat:(discovery) implementa busca com filtros e paginacao`
  - `feat:(shelf) adiciona estante com persistencia e tabela`
  - `test:(core) adiciona cobertura para regras principais`

## Observações

- O projeto roda sem chave de API.
- A Google Books API pode sofrer rate limit em buscas intensas.
- A estante e a sessão sobrevivem ao refresh por persistência local.
