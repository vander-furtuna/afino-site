# Design

Inspirado no Fluent Design do Windows 11, com a identidade do Afino. Não usa logotipo nem imagem da Microsoft.

- **Fundo:** o símbolo do Afino em tamanho grande, no papel de parede. As janelas são translúcidas e deixam ele passar.
- **Cores:** os mesmos neutros e o mesmo azul das telas do programa. Claro e escuro seguem o sistema, e a pessoa pode trocar.
- **Curva:** o degradê do símbolo, do rosa dos graves ao ciano dos agudos.
- **Fonte:** Segoe UI Variable, que vem com o Windows. Ela não pode ser distribuída, então outros sistemas usam a própria fonte.
- **Formas:** cantos de 4 px nos controles e de 8 px nas janelas. Listas no formato das Configurações do Windows. A lista de presets rola sem barra aparente; o item cortado na borda mostra que há mais.
- **Movimento:** a curva vai de um preset ao outro em 0,3 s, e a marca do modo escolhido desliza. Quem pede menos movimento no sistema vê a troca direta.

As telas do programa em `public/screens` são fotos do Afino de verdade, com dados de exemplo e a barra de título trocada pela moldura da página. Refaça quando a janela mudar.

## Estados

| Elemento | Estados |
| --- | --- |
| Botão de baixar | Com versão publicada, leva ao GitHub. Sem ela, fica desligado e explica |
| Links para o código | Só aparecem com versão publicada, porque antes o repositório é privado |
| Demonstração | Ligada, desligada e em comparação, com os mesmos avisos de volume do programa |
| Música | Parada, carregando, tocando e com falha. Nada toca nem é baixado antes do clique |
