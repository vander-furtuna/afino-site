import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

import { openPage } from "./open-page";

/** Erros de console e pedidos com falha durante a visita. */
function collectProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("response", (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`));
  return problems;
}

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`tema ${colorScheme}`, () => {
    test.use({ colorScheme, contextOptions: { reducedMotion: "reduce" } });

    test("abre sem erros, segue o sistema e passa na checagem de acessibilidade", async ({ page }) => {
      const problems = collectProblems(page);
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", colorScheme);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target).join(" | ")}`)).toEqual([]);
      expect(problems).toEqual([]);
    });
  });
}

// Fora do Windows, a fonte é outra e pode ser mais larga: o espaço extra entre as letras imita isso.
for (const [width, spacing] of [[320, "0"], [320, "0.06em"], [390, "0.06em"], [768, "0"], [1024, "0"], [1440, "0"]] as const) {
  test(`a página não rola para o lado: ${width} px, letras com espaço ${spacing}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.addStyleTag({ content: `* { letter-spacing: ${spacing} !important; }` });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    // A janela esconde o que passa da borda, então a conta acima não vê um controle cortado.
    const cut = await page.locator("#experimentar [role=slider], #experimentar figure, #experimentar [role=switch], footer button, footer [role=img]").evaluateAll(
      (nodes) => nodes.filter((node) => node.getBoundingClientRect().right > innerWidth).length,
    );
    expect(cut, "controles cortados").toBe(0);
  });
}

test("experimentar um preset muda a curva", async ({ page }) => {
  await openPage(page);
  await page.getByRole("main").getByRole("link", { name: "Testar com música" }).click();
  const line = page.locator("#experimentar svg path[stroke-width='3']");
  const before = await line.getAttribute("d");
  await page.locator("label").filter({ hasText: /^Voz clara$/ }).click();
  await expect(page.getByTestId("volume-note")).toHaveText("Volume reduzido em 3,0 dB para não distorcer");
  await expect(line).not.toHaveAttribute("d", before ?? "");
});

test("a curva do rodapé vai de ponta a ponta e segue o preset", async ({ page }) => {
  await openPage(page);
  const curve = page.getByTestId("footer-curve");
  await curve.scrollIntoViewIfNeeded();
  const line = curve.locator("path[stroke-width='3']");
  const shape = () => line.getAttribute("d");
  const demoShape = () => page.locator("#experimentar svg path[stroke-width='3']").getAttribute("d");
  const before = await shape();
  await page.locator("label").filter({ hasText: /^Voz clara$/ }).click();
  await expect(line).not.toHaveAttribute("d", before ?? "");
  await expect.poll(async () => (await shape()) === (await demoShape())).toBe(true);
  const voice = await shape();
  await page.getByRole("button", { name: "Próximo preset" }).click();
  await expect(line).not.toHaveAttribute("d", voice ?? "");
  const box = await curve.locator("svg").boundingBox();
  expect(box?.x).toBe(0);
  expect(box?.width).toBe(await page.evaluate(() => document.documentElement.clientWidth));
});

test("o tema escolhido continua depois de recarregar", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await openPage(page);
  await page.getByRole("button", { name: /Trocar entre tema/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("cada modo mostra a própria tela, e uma pergunta abre", async ({ page }) => {
  await openPage(page);
  for (const [name, screen] of [["Faixas", "Modo Faixas"], ["Avançado", "Modo Avançado"], ["Simples", "Modo Simples"]] as const) {
    await page.getByRole("tab", { name: new RegExp(`^${name}`) }).click();
    const image = page.getByRole("img", { name: new RegExp(screen) });
    await expect(image).toBeVisible();
    await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
  }
  await page.getByRole("button", { name: "O Afino é gratuito?" }).click();
  await expect(page.getByText("Ele é gratuito e de código aberto")).toBeVisible();
});

test("os elementos aparecem ao rolar, e nenhum fica escondido", async ({ page }) => {
  await page.goto("/");
  const waiting = page.locator("[data-reveal=waiting]");
  await expect.poll(() => waiting.count()).toBeGreaterThan(10);
  for (let i = 0; i < 60 && (await waiting.count()) > 0; i++) {
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(60);
  }
  await expect(waiting).toHaveCount(0);
  await expect(page.getByRole("img", { name: "vander.dev" })).toBeInViewport();
});

test("com menos movimento no sistema, tudo já nasce visível", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(page.locator("[data-reveal=waiting]")).toHaveCount(0);
});

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("o conteúdo aparece", async ({ page }) => {
    await page.goto("/");
    expect(await page.locator("[data-reveal]").evaluateAll((nodes) => nodes.filter((node) => getComputedStyle(node).opacity === "0").length)).toBe(0);
  });
});

test("a página se apresenta aos buscadores e aos links compartilhados", async ({ page, request }) => {
  const site = "https://afino.vander.tec.br";
  await page.goto("/");
  const content = (selector: string) => page.locator(selector).getAttribute("content");

  expect((await page.title()).length).toBeLessThanOrEqual(60);
  expect((await content("meta[name=description]"))?.length).toBeLessThanOrEqual(160);
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", new RegExp(`^${site}/?$`));
  await expect(page.locator("h1")).toHaveCount(1);
  expect(await content("meta[name='twitter:card']")).toBe("summary_large_image");

  // O banner existe no endereço anunciado, no tamanho certo e leve o bastante para o WhatsApp.
  expect(await content("meta[property='og:image:width']")).toBe("1200");
  expect(await content("meta[property='og:image:height']")).toBe("630");
  const banner = new URL((await content("meta[property='og:image']")) ?? "");
  expect(banner.origin).toBe(site);
  const image = await request.get(banner.pathname);
  expect(image.headers()["content-type"]).toBe("image/png");
  expect((await image.body()).length).toBeLessThan(300_000);

  const data = JSON.parse((await page.locator("script[type='application/ld+json']").textContent()) ?? "");
  expect(data["@graph"].map((item: { "@type": string }) => item["@type"])).toEqual(["WebSite", "SoftwareApplication"]);
  expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${site}/sitemap.xml`);
  expect(await (await request.get("/sitemap.xml")).text()).toContain(`<loc>${site}/</loc>`);
});

test("um endereço errado mostra a página de erro", async ({ page }) => {
  expect((await page.goto("/nao-existe"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Esta página não existe" })).toBeVisible();
  await expect(page.locator("meta[name=robots][content*=noindex]").first()).toBeAttached();
  await expect(page.locator("link[rel=canonical]")).toHaveCount(0);
});
