# Design

Inspirado no Fluent Design do Windows 11, com a identidade do Afino. Não usa logotipo nem imagem da Microsoft.

- **Fundo:** o símbolo do Afino em tamanho grande, no papel de parede. As janelas são translúcidas e deixam ele passar.
- **Cores:** os mesmos neutros e o mesmo azul das telas do programa. Claro e escuro seguem o sistema, e a pessoa pode trocar.
- **Curva:** o degradê do símbolo, do rosa dos graves ao ciano dos agudos.
- **Rodapé:** os logos do Afino e de quem desenvolve, no alto, e a curva de ponta a ponta embaixo. É a mesma curva da demonstração, e o seletor ao lado dos links troca o preset ali mesmo.
- **Logo vander.dev:** o degradê da curva no símbolo e a primeira cor dele no ponto. O texto segue a cor do tema. Versões soltas em `docs/brand`.
- **Fonte:** Segoe UI Variable, que vem com o Windows. Ela não pode ser distribuída, então outros sistemas usam a própria fonte.
- **Formas:** cantos de 4 px nos controles e de 8 px nas janelas. Listas no formato das Configurações do Windows. A escolha de música abre como no Windows: o item atual fica por cima do campo, com a marca azul à esquerda. A lista de presets rola sem barra aparente; o item cortado na borda mostra que há mais.
- **Movimento:** curto, sempre com a mesma curva de desaceleração do Windows.
  - Ao abrir, o texto e a janela sobem. Ao rolar, os elementos com `data-reveal` sobem de leve, em sequência e uma vez só. A curva do rodapé nasce reta e toma forma.
  - Nas interações: a curva vai de um preset ao outro em 0,3 s, o nome troca junto, os botões cedem ao clique e a troca de tema é gradual.
  - Com música, o símbolo e as curvas pulsam com o grave que está tocando (`data-pulse`). Sobe depressa e desce devagar, sem piscar. O símbolo precisa do `will-change-transform`: sem ele, a página cai de 145 para 25 quadros por segundo.
  - Quem pede menos movimento no sistema vê tudo pronto, sem animação. Sem JavaScript, nada fica escondido.

As telas do programa em `public/screens` são fotos do Afino de verdade, com dados de exemplo e a barra de título trocada pela moldura da página. Refaça quando a janela mudar.

**Banner dos links:** `src/app/opengraph-image.png`, 1200 × 630, feito por `pnpm share-image`. Fundo escuro, símbolo, nome e a curva do rodapé. O essencial fica no centro, porque alguns aplicativos cortam em quadrado.

## Estados

| Elemento | Estados |
| --- | --- |
| Botão de baixar | Com versão publicada, leva ao GitHub. Sem ela, fica desligado e explica |
| Links para o código | Só aparecem com versão publicada, porque antes o repositório é privado |
| Demonstração | Ligada, desligada e em comparação, com os mesmos avisos de volume do programa |
| Música | Parada, carregando, tocando e com falha. Nada toca nem é baixado antes do clique |
