import { BrandLink } from "@/shared/components/brand/brand-link.component";
import { ThemeToggle } from "@/shared/components/theme/theme-toggle.component";
import { Button } from "@/shared/components/ui/button";

const SECTIONS = [
  { href: "#modos", label: "Modos" },
  { href: "#recursos", label: "Recursos" },
  { href: "#antes-de-instalar", label: "Antes de instalar" },
  { href: "#perguntas", label: "Perguntas" },
];

export function SiteHeader() {
  return (
    <header className="bg-acrylic sticky top-0 z-20 border-b backdrop-blur-2xl backdrop-saturate-150">
      <div className="page flex h-14 items-center gap-4">
        <BrandLink />
        <nav aria-label="Seções da página" className="ml-auto hidden md:block">
          <ul className="flex">
            {SECTIONS.map(({ href, label }) => (
              <li key={href}>
                <Button asChild variant="subtle" className="px-3">
                  <a href={href}>{label}</a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-md:ml-auto">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
