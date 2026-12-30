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
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `largura ${width}`).toBeLessThanOrEqual(0);
    // A janela esconde o que passa da borda, então a conta acima não vê um controle cortado.
    const cut = await page.locator("#experimentar [role=slider], #experimentar figure, #experimentar [role=switch]").evaluateAll(
      (nodes) => nodes.filter((node) => node.getBoundingClientRect().right > innerWidth).length,
    );
    expect(cut, `controles cortados na largura ${width}`).toBe(0);
  }
});

test("experimentar um preset muda a curva", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Experimentar os presets" }).click();
  const line = page.locator("#experimentar svg path[stroke-width='3']");
  const before = await line.getAttribute("d");
  await page.locator("label").filter({ hasText: /^Voz clara$/ }).click();
  await expect(page.getByTestId("volume-note")).toHaveText("Volume reduzido em 3,0 dB para não distorcer");
  await expect(line).not.toHaveAttribute("d", before ?? "");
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

test("um endereço errado mostra a página de erro", async ({ page }) => {
  expect((await page.goto("/nao-existe"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Esta página não existe" })).toBeVisible();
});
