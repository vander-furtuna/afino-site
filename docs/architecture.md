# Arquitetura

```
src/
  app/                       rota única, tema e imagem de compartilhamento
  features/
    landing/                 seções da página e os textos delas
    equalizer-demo/          a curva interativa
      domain/                cálculo dos filtros, sem React
      constants/             os 26 presets de fábrica
      components/
    download/                botão de baixar e a versão publicada
  shared/                    botões, janela, tema e utilitários
tests/
  e2e/                       a página pronta, no navegador
  fixtures/                  curvas calculadas pelo programa em C++
```

- `app` só compõe. As seções ficam em `landing`, que usa `equalizer-demo` e `download`. Essas duas não conhecem `landing`.
- `domain` é a única camada separada, porque é a única com regra própria. Não há serviço, repositório nem ação: a página não tem servidor nem dados remotos.
- O estado é local. O tema fica no atributo `data-theme` e no `localStorage`.

## Nomes

Arquivos em inglês, em kebab-case, com sufixo: `.component.tsx`, `.rule.ts`, `.entity.ts`, `.type.ts`, `.constant.ts`, `.util.ts` e `.test.ts(x)` ao lado do arquivo. Exceções: os nomes do Next.js e os componentes no formato do shadcn, em `src/shared/components/ui`.
