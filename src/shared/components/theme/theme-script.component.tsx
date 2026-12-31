import { THEME_KEY } from "./theme.constant";

/** Aplica o tema antes da primeira pintura: o escolhido na página ou, sem escolha, o do sistema. */
const SCRIPT = `(()=>{let t;try{t=localStorage.getItem("${THEME_KEY}")}catch{}
document.documentElement.dataset.theme=t==="light"||t==="dark"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
