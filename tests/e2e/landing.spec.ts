import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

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

test("a página não rola para o lado", async ({ page }) => {
  // Fora do Windows, a fonte é outra e pode ser mais larga: o espaço extra entre as letras imita isso.
  for (const [width, spacing] of [[320, "0"], [320, "0.06em"], [390, "0.06em"], [768, "0"], [1024, "0"], [1440, "0"]] as const) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.addStyleTag({ content: `* { letter-spacing: ${spacing} !important; }` });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `largura ${width}`).toBeLessThanOrEqual(0);
    // A janela esconde o que passa da borda, então a conta acima não vê um controle cortado.
    const cut = await page.locator("#experimentar [role=slider], #experimentar figure, #experimentar [role=switch], footer button, footer [role=img]").evaluateAll(
      (nodes) => nodes.filter((node) => node.getBoundingClientRect().right > innerWidth).length,
    );
    expect(cut, `controles cortados na largura ${width}`).toBe(0);
  }
});

test("experimentar um preset muda a curva", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("main").getByRole("link", { name: "Testar com música" }).click();
  const line = page.locator("#experimentar svg path[stroke-width='3']");
  const before = await line.getAttribute("d");
  await page.locator("label").filter({ hasText: /^Voz clara$/ }).click();
  await expect(page.getByTestId("volume-note")).toHaveText("Volume reduzido em 3,0 dB para não distorcer");
  await expect(line).not.toHaveAttribute("d", before ?? "");
});

test("a curva do rodapé vai de ponta a ponta e segue o preset", async ({ page }) => {
  await page.goto("/");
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
  await page.goto("/");
  await page.getByRole("button", { name: /Trocar entre tema/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("cada modo mostra a própria tela, e uma pergunta abre", async ({ page }) => {
  await page.goto("/");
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

test("um endereço errado mostra a página de erro", async ({ page }) => {
  expect((await page.goto("/nao-existe"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Esta página não existe" })).toBeVisible();
});
