import { RELEASE, REPOSITORY_URL } from "@/features/download/constants/release.constant";

const LINKS = [
  { href: REPOSITORY_URL, label: "Código no GitHub" },
  { href: `${REPOSITORY_URL}/issues/new/choose`, label: "Contar um problema" },
  { href: `${REPOSITORY_URL}/blob/main/LICENSE`, label: "Licença" },
];

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="page text-muted-foreground flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8 text-sm">
        <p className="max-w-[60ch]">
          Afino, com a licença Apache 2.0. Windows é marca da Microsoft, que não tem relação com este projeto.
        </p>
        {RELEASE && (
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="focus-ring text-link rounded-control hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
