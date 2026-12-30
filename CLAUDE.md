# afino-site

Landing page do Afino. Converse e escreva os textos da página em português do Brasil, em linguagem simples. Código, arquivos e commits em inglês.

## Antes de implementar

1. Leia `docs/status.md` e o documento da área (índice em `docs/README.md`).
2. Inspecione o código e apresente um plano do tamanho da tarefa.

## Regras

- `domain` não importa React, Next.js, motion nem componentes. O lint cobra.
- Uma responsabilidade pública por arquivo, em kebab-case com sufixo (`docs/architecture.md`). Sem pastas vazias.
- Cores só pelos tokens de `src/app/globals.css`.
- Não prometa na página o que o programa não faz. A fonte é o README do repositório `afino`.
- O Windows 10 ainda não é anunciado como compatível.
- `RELEASE`, em `src/features/download/constants/release.constant.ts`, só muda depois que a versão existir no GitHub.
- Git Flow em `docs/git-flow.md`. Merge e publicação são decisão de Vander.

## Ao concluir

Rode `pnpm verify` e `pnpm test:e2e`, atualize `docs/status.md` e informe o que mudou, o que foi testado e as limitações.
