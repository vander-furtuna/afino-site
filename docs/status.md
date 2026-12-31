# Status

Atualizado em 31/12/2026.

## Implementado

- Página única em português: apresentação, demonstração da curva, modos, recursos, cuidados antes de instalar, perguntas e botão de baixar.
- Teste com música na janela do começo: sete trechos livres, presets, controles e comparação com o som original.
- Rodapé com os logos do Afino e da vander.dev, seletor de preset e a curva de ponta a ponta.
- Movimento na entrada das seções, nas interações e no ritmo da música.
- Temas claro e escuro, versão para celular, página 404 e banner para links compartilhados.
- Dados para buscadores: título, descrição, endereço oficial, mapa do site, `robots.txt` e descrição do programa no formato do schema.org.
- Lint, tipos, testes e CI no GitHub.
- Workflow que publica a `main` no GitHub Pages. Ainda não rodou.

## Validado

- Curva igual à do programa nos 26 presets, com diferença menor que 0,001 dB.
- O som que sai do navegador segue os filtros, medido no Chrome.
- Página pronta no Chrome, em tamanho de computador e de celular, sem erros de acessibilidade no axe.

## Não validado

- O som, por ouvido: só por medição.
- Firefox, Safari e Edge, celular de verdade e leitor de tela.
- Hospedagem: a primeira publicação sai com o merge da `release/0.1.0` na `main`. Falta conferir a página no endereço final.

## Para publicar

O repositório está aberto, e o GitHub Pages espera a primeira publicação. A ordem do que falta está em [publishing.md](publishing.md).

## Depois

- Versão em inglês.
