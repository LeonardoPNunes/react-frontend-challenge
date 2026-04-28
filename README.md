# Libris

O **Libris** é um gerenciador de biblioteca pessoal e estante virtual desenvolvido para o desafio React Frontend. A aplicação permite pesquisar livros na Google Books API, visualizar detalhes da obra e gerenciar uma estante local com persistência de dados.

## Projeto escolhido

Projeto selecionado: **Libris (Livros)**

## Funcionalidades

- Autenticação simulada com sessão persistida
- Busca de livros com integração à Google Books API
- Debounce no campo de pesquisa
- Filtros por tipo de impressão e ordenação
- Paginação dos resultados
- Página de detalhes do livro
- Estante virtual com persistência local
- Gerenciamento de status de leitura: Quero ler, Lendo e Concluído
- Tema claro/escuro com persistência
- Tratamento de loading, erro e estados vazios

## Stack utilizada

- React + TypeScript + Vite
- TanStack Query
- Zustand
- TanStack Router
- TailwindCSS
- React Hook Form + Zod
- TanStack Form
- TanStack Table
- Vitest + React Testing Library

## Documentação

- Instruções para rodar o projeto: [INSTRUCTIONS.md](./INSTRUCTIONS.md)
- Decisões técnicas e arquitetura: [ARCHITECTURE.md](./ARCHITECTURE.md)

## Observações

- O projeto pode funcionar sem chave de API, mas o uso de `VITE_GOOGLE_BOOKS_API_KEY` é recomendado para evitar erro de cota `429`.
- As descrições retornadas pela Google Books API são tratadas antes da renderização para evitar exibição de HTML bruto.
- O foco da implementação foi manter uma arquitetura modular, separação clara de responsabilidades e testes relevantes.
