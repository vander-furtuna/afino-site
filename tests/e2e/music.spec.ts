import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

import { openPage } from "./open-page";

// Num computador ocupado, a música demora a começar. As medidas do som continuam com a mesma tolerância.
test.describe.configure({ timeout: 120_000 });
const START = { timeout: 30_000 };

/** Escuta a música antes dos filtros e o que a página manda para a saída, sem mudar o caminho do som. */
async function tapSound(page: Page) {
  await page.addInitScript(() => {
    const connect = AudioNode.prototype.connect as (this: AudioNode, ...args: unknown[]) => unknown;
    const taps: Record<string, AnalyserNode> = {};
    Object.assign(window, { taps });
    const listen = (name: string, node: AudioNode) => {
      taps[name] ??= new AnalyserNode(node.context, { fftSize: 8192, smoothingTimeConstant: 0 });
      connect.call(node, taps[name]);
    };
    AudioNode.prototype.connect = function (this: AudioNode, ...args: unknown[]) {
      if (this instanceof MediaElementAudioSourceNode && !taps.input) listen("input", this);
      if (args[0] instanceof AudioDestinationNode) listen("output", this);
      return connect.apply(this, args);
    } as typeof AudioNode.prototype.connect;
  });
}

/** Quanto a página muda os graves (30 a 60 Hz) e os agudos (8 a 12 kHz), em dB. Compara entrada e saída no mesmo instante. */
async function measureChange(page: Page) {
  await page.waitForTimeout(400);
  return page.evaluate(async () => {
    const { taps } = window as unknown as { taps: { input: AnalyserNode; output: AnalyserNode } };
    const bins = new Float32Array(taps.input.frequencyBinCount);
    const width = taps.input.context.sampleRate / taps.input.fftSize;
    const energy = (tap: AnalyserNode, low: number, high: number) => {
      tap.getFloatFrequencyData(bins);
      return bins.reduce((sum, db, k) => (k * width >= low && k * width <= high ? sum + 10 ** (db / 10) : sum), 0);
    };
    const total = { bassIn: 0, bassOut: 0, trebleIn: 0, trebleOut: 0 };
    for (let i = 0; i < 25; i++) {
      await new Promise((done) => setTimeout(done, 80));
      total.bassIn += energy(taps.input, 30, 60);
      total.bassOut += energy(taps.output, 30, 60);
      total.trebleIn += energy(taps.input, 8000, 12_000);
      total.trebleOut += energy(taps.output, 8000, 12_000);
    }
    return { bass: 10 * Math.log10(total.bassOut / total.bassIn), treble: 10 * Math.log10(total.trebleOut / total.trebleIn) };
  });
}

test("os controles mudam o som que sai da página", async ({ page }) => {
  await tapSound(page);
  await openPage(page);
  await page.locator("label").filter({ hasText: /^Plano$/ }).click();
  await page.getByRole("button", { name: "Tocar" }).click();
  await expect(page.getByRole("slider", { name: "Posição na música" })).toHaveAttribute("aria-valuenow", /^[1-9]/, START);

  // O símbolo pulsa com o grave que está tocando.
  const pulse = () => page.locator("img[data-pulse]").first().evaluate((node) => Number((node as HTMLElement).style.getPropertyValue("--pulse")));
  await expect.poll(pulse, START).toBeGreaterThan(0.2);

  const flat = await measureChange(page);
  expect(Math.abs(flat.bass)).toBeLessThan(1);
  expect(Math.abs(flat.treble)).toBeLessThan(1);

  // +12 dB nos graves e 12 dB a menos em tudo: o grave fica quase igual, e o agudo cai 12 dB.
  await page.getByRole("slider", { name: "Graves" }).press("End");
  const boosted = await measureChange(page);
  expect(Math.abs(boosted.bass)).toBeLessThan(1.5);
  expect(Math.abs(boosted.treble + 12)).toBeLessThan(1);

  // Comparar tira os filtros e deixa o mesmo volume: o grave também cai 12 dB.
  await page.getByRole("button", { name: "Segure para comparar" }).focus();
  await page.keyboard.down("Space");
  await expect(page.getByTestId("volume-note")).toHaveText("Ouvindo sem efeito");
  const compared = await measureChange(page);
  expect(Math.abs(compared.bass + 12)).toBeLessThan(1);
  expect(Math.abs(compared.treble + 12)).toBeLessThan(1);
  await page.keyboard.up("Space");
  await expect(page.getByTestId("volume-note")).toHaveText("Volume reduzido em 12,0 dB para não distorcer");
});

test("a lista de músicas funciona pelo teclado e cabe na tela", async ({ page }) => {
  await openPage(page);
  const song = page.getByRole("combobox", { name: "Música" });
  await song.focus();
  await page.keyboard.press("Enter");
  const list = page.getByRole("listbox");
  await expect(list).toBeVisible();
  await expect(page.getByRole("option", { selected: true })).toBeFocused();
  // Enquanto a lista se desdobra, o texto está meio transparente, e o axe reclamaria do contraste.
  await list.evaluate((node) => Promise.all(node.getAnimations().map(({ finished }) => finished)));
  const { violations } = await new AxeBuilder({ page }).include("[role=listbox]").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map(({ id }) => id)).toEqual([]);
  const box = await list.boundingBox();
  const screen = page.viewportSize();
  expect(box && screen && box.x >= 0 && box.y >= 0 && box.x + box.width <= screen.width && box.y + box.height <= screen.height).toBe(true);
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("option", { name: /^She Dreams/ })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(song).toHaveText("Pop rock: She Dreams in Blue");
  await expect(song).toBeFocused();
  // A inicial do título também escolhe.
  await page.keyboard.press("Enter");
  await expect(page.getByRole("option", { selected: true })).toBeFocused();
  await page.keyboard.press("m");
  await expect(page.getByRole("option", { name: /^Metalmania/ })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(song).toHaveText("Metal: Metalmania");
  // O foco volta para o campo um instante depois do texto. Sem ele, o Enter se perde.
  await expect(song).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(list).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(list).toBeHidden();
  await expect(song).toHaveText("Metal: Metalmania");
});

test("nenhuma música é baixada antes do clique, e todas tocam", async ({ page }) => {
  const requested = new Set<string>();
  page.on("request", (request) => request.url().endsWith(".mp3") && requested.add(new URL(request.url()).pathname));
  await openPage(page);
  await page.waitForLoadState("networkidle");
  expect(requested.size).toBe(0);

  const song = page.getByRole("combobox", { name: "Música" });
  const position = page.getByRole("slider", { name: "Posição na música" });
  await page.getByRole("button", { name: "Tocar" }).click();
  await song.click();
  const count = await page.getByRole("option").count();
  await page.keyboard.press("Escape");
  for (let i = 0; i < count; i++) {
    await song.click();
    await page.getByRole("option").nth(i).click();
    await expect(page.getByTestId("song-credit").getByRole("link")).toHaveCount(2);
    await expect(position).toHaveAttribute("aria-valuenow", /^[1-9]/, START);
  }
  expect(requested.size).toBe(7);

  await page.getByRole("button", { name: "Pausar" }).click();
  // Ao pausar, o navegador ainda manda uma última posição.
  await page.waitForTimeout(500);
  const stopped = await position.getAttribute("aria-valuenow");
  await page.waitForTimeout(1200);
  expect(await position.getAttribute("aria-valuenow")).toBe(stopped);
});
