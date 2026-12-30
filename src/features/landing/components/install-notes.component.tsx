import { GameControllerIcon, ShieldWarningIcon, SlidersHorizontalIcon, SpeakerSlashIcon, WarningIcon } from "@phosphor-icons/react/ssr";

import { SettingsList, type SettingsListItem } from "./settings-list.component";

const ITEMS: SettingsListItem[] = [
  {
    icon: SpeakerSlashIcon,
    title: "O som para por alguns segundos",
    description: "Isso acontece ao instalar, atualizar e remover. Pause a música antes.",
  },
  {
    icon: ShieldWarningIcon,
    title: "Uma proteção de áudio do Windows pode ser desligada",
    description:
      "O instalador pode ligar a chave DisableProtectedAudioDG, que vale para o computador inteiro. Com ela, programas com som protegido podem ficar sem som. A desinstalação desfaz, a não ser que outro efeito de som dependa dela.",
  },
  {
    icon: GameControllerIcon,
    title: "Jogos com anti-cheat podem recusar o Afino",
    description: "Não há garantia de compatibilidade com eles.",
  },
  {
    icon: SlidersHorizontalIcon,
    title: "Use só um equalizador em cada saída",
    description: "Com o Equalizer APO na mesma saída, os dois ajustes se somam.",
  },
];

export function InstallNotes() {
  return (
    <section id="antes-de-instalar" className="page grid gap-8 py-14 md:py-20 lg:grid-cols-[19rem_1fr] lg:gap-10">
      <h2 data-reveal className="text-3xl tracking-tight md:text-5xl">Antes de instalar</h2>
      <div className="grid gap-4">
        <div data-reveal className="bg-caution rounded-control flex gap-4 border px-5 py-4">
          <WarningIcon aria-hidden weight="fill" size={24} className="text-caution-icon mt-0.5 shrink-0" />
          <p className="leading-relaxed">
            <strong className="font-semibold">Esta é uma versão beta.</strong> Ela funciona, mas foi testada em poucos computadores e pode ter
            falhas. Crie um ponto de restauração e comece com o volume baixo.
          </p>
        </div>
        <SettingsList items={ITEMS} />
      </div>
    </section>
  );
}
