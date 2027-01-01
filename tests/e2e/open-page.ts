import type { Page } from "@playwright/test";

/** Abre a página e espera o React ligar os botões: antes disso, um clique ou uma tecla se perde. */
export async function openPage(page: Page): Promise<void> {
  await page.goto("/");
  await page.waitForFunction(() => [...document.querySelectorAll("button")].every((button) => Object.keys(button).some((key) => key.startsWith("__reactProps"))));
}
