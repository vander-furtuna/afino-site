# Publicação

A página vai para o GitHub Pages, em `https://afino.vander.tec.br`. O workflow `deploy.yml` testa e publica a cada mudança na `main`. O motivo da escolha está em [decisions/0002-github-pages.md](decisions/0002-github-pages.md).

## Primeira vez

A ordem importa: configurar o domínio no GitHub antes de criar o registro evita que outra pessoa publique nesse endereço.

1. **Feito em 31/12/2026:** Vander autoriza abrir o repositório. O plano gratuito do GitHub só publica repositórios públicos.
2. **Feito em 31/12/2026:** no GitHub, em Settings, Pages, escolher **GitHub Actions** como origem e preencher `afino.vander.tec.br` em **Custom domain**.
3. **Feito em 31/12/2026:** no Registro.br, na zona DNS de `vander.tec.br`, criar:

   | Nome | Tipo | Dados |
   | --- | --- | --- |
   | `afino` | CNAME | `vander-furtuna.github.io` |

4. **Feito em 31/12/2026:** fazer a `release/*` e o merge na `main`. O workflow publica.
5. **Feito em 31/12/2026:** quando o GitHub emitir o certificado, ligar **Enforce HTTPS** em Settings, Pages.

O que atrasou na primeira vez:

- Entrar no modo avançado do Registro.br troca os servidores DNS do domínio. O registro só vale para a internet quando essa transição termina, e isso levou mais de uma hora.
- O certificado não começou sozinho depois que o DNS respondeu. Remover o domínio em **Custom domain** e salvar de novo resolveu na hora.

## Conferir depois de publicar

- A página abre com HTTPS, e um endereço errado mostra a página 404.
- A música é entregue em pedaços, como o Safari pede. A resposta precisa ser `206`:

  ```powershell
  curl.exe -s -o NUL -r 0-1 -w "%{http_code}" https://afino.vander.tec.br/music/funkorama.mp3
  ```

- As músicas tocam num iPhone e num Mac, com Safari.
- O banner aparece ao enviar o link no WhatsApp e no [depurador do Facebook](https://developers.facebook.com/tools/debug/). Os aplicativos guardam a versão antiga por um tempo.

## Buscadores

No [Google Search Console](https://search.google.com/search-console):

1. Adicionar uma propriedade do tipo **Domínio**, com `vander.tec.br`. Ela vale também para `afino.vander.tec.br`.
2. No Registro.br, criar um registro TXT com o nome vazio e o código que o Google mostrar. Não usar o nome `afino`: ele já tem um CNAME, que não aceita outro registro junto.
3. Confirmar no Google. Se ele não encontrar o registro, esperar e tentar de novo.
4. Em **Sitemaps**, enviar `https://afino.vander.tec.br/sitemap.xml`.
5. Em **Inspeção de URL**, colar `https://afino.vander.tec.br/` e pedir a indexação.

O registro TXT precisa continuar no Registro.br, porque o Google confere de novo de tempos em tempos. Aparecer na busca pode levar semanas.
