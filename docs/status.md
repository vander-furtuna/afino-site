# Status

Atualizado em 30/12/2026.

## Implementado

- Página única em português: apresentação, demonstração da curva, modos, recursos, cuidados antes de instalar, perguntas e botão de baixar.
- Teste com música na janela do começo: sete trechos livres, presets, controles e comparação com o som original.
- Rodapé com os logos do Afino e da vander.dev, seletor de preset e a curva de ponta a ponta.
- Movimento na entrada das seções, nas interações e no ritmo da música.
- Temas claro e escuro, versão para celular, página 404 e imagem para links compartilhados.
- Lint, tipos, testes e CI escrita para o GitHub.

## Validado

- Curva igual à do programa nos 26 presets, com diferença menor que 0,001 dB.
- O som que sai do navegador segue os filtros, medido no Chrome.
- Página pronta no Chrome, em tamanho de computador e de celular, sem erros de acessibilidade no axe.

## Não validado

- O som, por ouvido: só por medição.
- Firefox, Safari e Edge, celular de verdade e leitor de tela.
- Hospedagem: a página ainda não foi publicada. O repositório no GitHub é privado.

## Para publicar

1. Publicar a beta do Afino e preencher `RELEASE` (`release.constant.ts`).
2. Escolher o endereço e definir `NEXT_PUBLIC_SITE_URL` no build, para a imagem de compartilhamento.
3. Vander autoriza abrir o repositório e publicar a página.

## Depois

- Versão em inglês.
