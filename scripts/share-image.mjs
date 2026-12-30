// Refaz a imagem dos links compartilhados a partir da página pronta. Uso: pnpm build, pnpm preview e, em outro terminal, pnpm share-image
import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light", reducedMotion: "reduce" });
await page.goto(url);
// A imagem fica só com o nome, a frase e a janela: botões não funcionam numa figura.
await page.addStyleTag({ content: "header nav, header button, #conteudo h1 ~ div { display: none !important } #conteudo h1 { margin-top: -2.5rem }" });
await page.screenshot({ path: "src/app/opengraph-image.png" });
await browser.close();
