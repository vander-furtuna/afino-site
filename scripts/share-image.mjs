// Refaz o banner dos links compartilhados e o ícone para a tela de início do iPhone. Uso: pnpm build, pnpm preview e, em outro terminal, pnpm share-image
// O nome e o símbolo ficam no centro: alguns aplicativos cortam a imagem em quadrado.
import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "dark", reducedMotion: "reduce" });
await page.goto(url);
// A curva é a do rodapé, com o preset que abre na página. Ela toma forma quando aparece na tela.
const curve = page.locator("footer svg[preserveAspectRatio]").last();
await curve.scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);
await curve.evaluate((svg) => {
  const banner = document.createElement("div");
  banner.id = "banner";
  banner.innerHTML = `
    <div class="curve"></div>
    <div class="brand"><img src="/afino.svg" alt=""><b>Afino</b></div>
    <p>Equalizador de som para Windows 11</p>`;
  banner.querySelector(".curve").append(svg.cloneNode(true));
  document.body.replaceChildren(banner);
});
await page.addStyleTag({
  content: `
    html, body { overflow: hidden !important }
    #banner { position: fixed; inset: 0; display: grid; justify-items: center; align-content: start; padding-top: 104px; background: #202020; color: #fff; font-family: "Segoe UI Variable Display", "Segoe UI", sans-serif }
    #banner .brand { display: flex; align-items: center; gap: 20px; font-size: 160px; line-height: 1; letter-spacing: -0.005em }
    #banner .brand b { font-weight: 600; margin-top: -18px }
    #banner .brand img { width: 176px; height: 176px }
    #banner p { margin-top: 28px; font-size: 38px; color: #e6e6e6 }
    #banner .curve { position: absolute; inset: auto 0 0; height: 300px }
    #banner .curve svg { position: absolute; inset: 0; width: 100%; height: 100% }
    #banner .curve path[stroke] { stroke-width: 5 }`,
});
await page.locator("#banner img").evaluate((image) => image.decode());
await page.screenshot({ path: "src/app/opengraph-image.png" });
// O iPhone corta os cantos e pinta de preto o que for transparente: o ícone tem fundo e folga.
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<body style="margin:0;display:grid;place-items:center;height:180px;background:#fff"><img src="${new URL("/afino.svg", url)}" width="136" height="136">`);
await page.locator("img").evaluate((image) => image.decode());
await page.screenshot({ path: "src/app/apple-icon.png" });
await browser.close();
