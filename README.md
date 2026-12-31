# afino-site

Landing page do [Afino](https://github.com/vander-furtuna/afino), o equalizador de som para Windows 11. Página estática em Next.js, com visual inspirado no Fluent Design.

```powershell
pnpm install
pnpm dev
```

| Comando | O que faz |
| --- | --- |
| `pnpm verify` | Lint, tipos, testes e build |
| `pnpm test:e2e` | Build e testes no navegador. Com `PLAYWRIGHT_CHANNEL=chrome`, usa o Chrome instalado |
| `pnpm preview` | Abre a página pronta, de `out/`, em `http://localhost:3000` |
| `pnpm share-image` | Refaz o banner dos links compartilhados e o ícone do iPhone, com o `preview` aberto |

A documentação está em [docs](docs/README.md). O estado atual, em [docs/status.md](docs/status.md).

Licença [Apache 2.0](LICENSE). As músicas têm licença própria, em [docs/music.md](docs/music.md).
