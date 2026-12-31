import type { Icon } from "@phosphor-icons/react";

export interface SettingsListItem {
  icon: Icon;
  title: string;
  description: string;
}

/** Linhas no formato das Configurações do Windows 11. */
export function SettingsList({ items }: { items: readonly SettingsListItem[] }) {
  return (
    <ul className="grid gap-1">
      {items.map(({ icon: ItemIcon, title, description }) => (
        <li data-reveal key={title} className="bg-card rounded-control flex gap-5 border px-5 py-4">
          <ItemIcon aria-hidden size={24} className="mt-0.5 shrink-0" />
          <div>
            <h3 className="font-sans font-semibold">{title}</h3>
            <p className="text-muted-foreground mt-0.5 leading-relaxed wrap-anywhere">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
