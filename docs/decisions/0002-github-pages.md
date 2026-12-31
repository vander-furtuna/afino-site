# 0002: GitHub Pages

Data: 31/12/2026. Situação: aceita. Substitui o Firebase Hosting, escolhido no plano.

A página tem cerca de 10 MB, quase tudo música. Uma visita que toca uma música gasta até 3 MB.

| Opção gratuita | Por que não |
| --- | --- |
| Firebase Hosting | 360 MB por dia, ou cerca de 120 visitas com música |
| Cloudflare Pages | Responde `200` a pedidos de parte do arquivo, e o Safari costuma exigir `206` para tocar áudio |
| Netlify | Cerca de 15 GB por mês, e sai do ar ao passar disso |
| Vercel | 100 GB por mês, mas pode pausar o projeto por 30 dias |

O GitHub Pages dá 100 GB por mês, responde `206` e não pede outra conta.

**O que se perde:** ele não aceita cabeçalhos próprios. `base-uri` e `object-src` foram para uma tag `meta`. A proteção contra abrir a página dentro de outra (`frame-ancestors`) não funciona em `meta` e ficou de fora: a página não tem login nem formulário.
