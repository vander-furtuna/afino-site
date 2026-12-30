# Git Flow

| Branch | Uso | Sai de | Volta para |
| --- | --- | --- | --- |
| `main` | O que está publicado, com tag | | |
| `develop` | Integração | `main` | `main`, por `release/*` |
| `feature/<escopo>` | Uma mudança coerente | `develop` | `develop` |
| `release/<versão>` | Fechamento da versão | `develop` | `main` e `develop` |

Commits: `tipo(escopo): resumo no imperativo, em inglês`. Tipos: `feat`, `fix`, `docs`, `test`, `refactor`, `style`, `build`, `ci`, `chore`.

Merge, publicação, `push --force`, `reset --hard` e apagar branch remota precisam de autorização de Vander.
