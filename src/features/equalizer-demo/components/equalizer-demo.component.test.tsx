import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import { EqualizerDemo } from "./equalizer-demo.component";

const note = () => screen.getByTestId("volume-note").textContent;

describe("EqualizerDemo", () => {
  beforeEach(() => {
    render(<EqualizerDemo />);
  });

  it("mostra os 26 presets do programa", () => {
    expect(screen.getAllByRole("radio")).toHaveLength(26);
  });

  it("troca de preset e recalcula o volume", async () => {
    await userEvent.click(screen.getByRole("radio", { name: "Voz clara" }));
    expect(screen.getByRole("figure", { name: /preset Voz clara/ })).toBeInTheDocument();
    expect(note()).toBe("Volume reduzido em 3,0 dB para não distorcer");
  });

  it("no Plano, o volume não muda até mexer nos tons", async () => {
    await userEvent.click(screen.getByRole("radio", { name: "Plano" }));
    expect(note()).toBe("Sem mudança no volume");
    screen.getByRole("slider", { name: "Graves" }).focus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(screen.getByRole("slider", { name: "Graves" })).toHaveAttribute("aria-valuetext", "+1,0 dB");
    expect(note()).toBe("Volume reduzido em 1,0 dB para não distorcer");
  });

  it("segurar para comparar tira o efeito só enquanto está pressionado", async () => {
    const user = userEvent.setup();
    const button = screen.getByRole("button", { name: "Segure para comparar" });
    button.focus();
    await user.keyboard("{ >}");
    expect(note()).toBe("Ouvindo sem efeito");
    await user.keyboard("{/ }");
    expect(note()).toBe("Volume reduzido em 6,0 dB para não distorcer");
  });

  it("avisa quando o navegador não consegue tocar", async () => {
    // O jsdom não tem AudioContext, como um navegador sem suporte.
    await userEvent.click(screen.getByRole("button", { name: "Tocar" }));
    expect(screen.getByRole("status")).toHaveTextContent("Não consegui tocar esta música");
  });

  it("desligado, volta ao som original e trava os controles", async () => {
    await userEvent.click(screen.getByRole("switch", { name: "Equalizador" }));
    expect(note()).toBe("Som original");
    expect(screen.getByRole("slider", { name: "Graves" })).toHaveAttribute("data-disabled");
  });
});
