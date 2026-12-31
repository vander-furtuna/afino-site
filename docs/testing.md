# Testes

| Camada | Ferramenta | O que cobre |
| --- | --- | --- |
| Cálculo da curva | Vitest, em Node | Os 26 presets, com três combinações de controles cada, contra o C++ do programa |
| Componentes | Vitest com jsdom e Testing Library | Demonstração, comparação, falha ao tocar e botão de baixar |
| Som | Playwright | Compara a música antes e depois dos filtros, no mesmo instante, com diferença menor que 1,5 dB do previsto |
| Página pronta | Playwright, em computador e celular | Erros, presets, curva do rodapé, entrada ao rolar, menos movimento, sem JavaScript, tema, modos, corte lateral em cinco larguras, dados para buscadores e links, e página 404 |
| Acessibilidade | axe, dentro do Playwright | WCAG 2.2 A e AA, nos dois temas |

O axe acha só parte dos problemas. Leitor de tela precisa de teste com uma pessoa.

## Curvas de referência

`tests/fixtures/core-curves.json` saiu de `build` e `curveDb`, em `src/core/presets.h` do repositório `afino`, na versão 0.5.0-beta.1. Se os presets ou os filtros mudarem lá, gere de novo: para cada preset, as misturas força/graves/médios/agudos `100/0/0/0`, `60/4/0/−3` e `100/−6/2/5`, nas frequências listadas no teste.
