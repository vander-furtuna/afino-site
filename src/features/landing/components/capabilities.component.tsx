import { ArrowsLeftRightIcon, CpuIcon, FeatherIcon, HeadphonesIcon, KeyboardIcon, LockKeyIcon, TrashIcon } from "@phosphor-icons/react/ssr";

import { SettingsList, type SettingsListItem } from "./settings-list.component";

const ITEMS: SettingsListItem[] = [
  {
    icon: CpuIcon,
    title: "Nativo, dentro do áudio do Windows",
    description: "Escrito em C++, sem driver nem placa de som virtual. O motor trabalha direto na saída escolhida.",
  },
  {
    icon: FeatherIcon,
    title: "Leve na memória",
    description: "Com a janela fechada, usa menos de 3 MB de memória RAM e o som continua ajustado. Com ela aberta, cerca de 50 MB.",
  },
  {
    icon: HeadphonesIcon,
    title: "Um ajuste para cada saída",
    description: "O fone e a caixa de som guardam presets diferentes. Ao trocar de saída, o ajuste dela já está lá.",
  },
  {
    icon: KeyboardIcon,
    title: "Sempre à mão na bandeja",
    description: "Troque de preset pelo ícone ao lado do relógio, ou ligue e desligue com Ctrl + Alt + F9.",
  },
  {
    icon: ArrowsLeftRightIcon,
    title: "Conversa com outros equalizadores",
    description: "Importa e exporta filtros no formato do Equalizer APO e do AutoEq.",
  },
  {
    icon: LockKeyIcon,
    title: "Sem conta e sem anúncios",
    description: "O código do Afino não acessa a internet. Seus presets ficam no seu computador.",
  },
  {
    icon: TrashIcon,
    title: "Sai sem deixar restos",
    description: "A desinstalação devolve ao Windows as configurações de som de antes.",
  },
];

export function Capabilities() {
  return (
    <section id="recursos" className="page grid gap-8 py-14 md:py-20 lg:grid-cols-[19rem_1fr] lg:gap-10">
      <h2 data-reveal className="text-3xl tracking-tight md:text-5xl">Feito para o Windows</h2>
      <SettingsList items={ITEMS} />
    </section>
  );
}
