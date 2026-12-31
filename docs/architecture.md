# Arquitetura

```
src/
  app/                       rota única, tema, mapa do site e banner de compartilhamento
  features/
    landing/                 seções da página e os textos delas
    equalizer-demo/          a curva interativa
      domain/                cálculo dos filtros, sem React
      constants/             os 26 presets de fábrica e as músicas
      infrastructure/        os filtros no Web Audio
      hooks/                 tocar, pausar, trocar e avançar a música
      components/
    download/                botão de baixar e a versão publicada
  shared/                    botões, janela, tema, utilitários, endereço e descrição do site
tests/
  e2e/                       a página pronta, no navegador
  fixtures/                  curvas calculadas pelo programa em C++
```

- `app` só compõe. As seções ficam em `landing`, que usa `equalizer-demo` e `download`. Essas duas não conhecem `landing`.
- `domain` calcula os coeficientes, usados tanto no desenho quanto no som. `infrastructure` só os entrega ao Web Audio. Não há serviço, repositório nem ação: a página não tem servidor nem dados remotos.
- O som usa `IIRFilterNode` com os coeficientes do programa. O filtro pronto do navegador (`BiquadFilterNode`) ignora a largura das prateleiras e soaria diferente. O programa tem ainda um limitador, que a página não tem: aqui, só o pré-ganho evita a distorção.
- O `EqualizerProvider` guarda o preset e os controles, para a janela e o rodapé mostrarem a mesma curva. O resto do estado é local. O tema fica no atributo `data-theme` e no `localStorage`.

## Nomes

Arquivos em inglês, em kebab-case, com sufixo: `.component.tsx`, `.rule.ts`, `.entity.ts`, `.type.ts`, `.constant.ts`, `.client.ts`, `.hook.ts`, `.util.ts` e `.test.ts(x)` ao lado do arquivo. Exceções: os nomes do Next.js e os componentes no formato do shadcn, em `src/shared/components/ui`.
