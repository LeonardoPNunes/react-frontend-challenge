# ARCHITECTURE

## Estrutura escolhida

O projeto segue uma estrutura modular inspirada em Feature-Sliced Design:

- `app`: bootstrap, providers globais e estilos.
- `routes`: rotas do TanStack Router e guards de autenticação.
- `entities`: modelos e adapters de domínio, como livros.
- `features`: regras de negócio isoladas por módulo (`auth`, `books-discovery`, `book-details`, `shelf`).
- `shared`: utilitários, componentes reutilizáveis, tema, query client e helpers.

Essa divisão permite crescer sem misturar UI, regra de negócio e acesso a dados.

## Autenticação sem backend

A autenticação é simulada no frontend com `Zod + React Hook Form` para validação da tela de login.
Ao enviar um formulário válido, o app gera um token fictício e persiste sessão com `zustand/persist` em `localStorage`.

O acesso às rotas privadas é protegido no `beforeLoad` do TanStack Router:

- usuários não autenticados são redirecionados para `/login`
- usuários autenticados não retornam para a tela de login por engano

## Integração com Google Books

O maior cuidado com a API foi não acoplar a UI ao payload cru da Google Books API, porque ele vem inconsistente e profundamente aninhado.
Por isso usei um adapter em `entities/books/api/books-adapter.ts` para:

- normalizar dados faltantes
- garantir fallback de capa e título
- converter `http` para `https` nas thumbnails
- entregar interfaces limpas e previsíveis para o frontend

Na busca, o cache usa `TanStack Query` com keys estáveis por:

- termo pesquisado
- página
- `printType`
- `orderBy`

Isso evita refetches desnecessários e mantém a paginação previsível.

## Estado e persistência

- `TanStack Query`: estado assíncrono da API e cache.
- `Zustand`: autenticação, estante e tema.
- `persist middleware`: mantém sessão, tema e estante após refresh.

## UI e UX

A interface foi pensada para ser responsiva, minimalista e com feedback claro:

- skeletons durante carregamento
- empty states para busca vazia, falhas e estante sem livros
- toasts para ações da estante
- tema dark/light persistido via store
- fallback visual para livros sem thumbnail
