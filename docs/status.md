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
- Hospedagem: a página ainda não foi publicada. O repositório no GitHub é privado.

## Para publicar

1. Preencher `RELEASE` (`release.constant.ts`) com a beta, já publicada.
2. Vander autoriza abrir o repositório e publicar a página.
3. Seguir a ordem de [publishing.md](publishing.md).

## Depois

- Versão em inglês.
