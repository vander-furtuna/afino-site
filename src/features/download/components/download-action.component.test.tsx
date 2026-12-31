import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DownloadAction } from "./download-action.component";

describe("DownloadAction", () => {
  it("sem versão publicada, fica desligado e explica", () => {
    render(<DownloadAction release={null} id="test" />);
    expect(screen.getByRole("button", { name: "Baixar a versão beta" })).toBeDisabled();
    expect(screen.getByText("A versão beta ainda não foi publicada.")).toBeInTheDocument();
  });

  it("com versão publicada, leva para a página dela", () => {
    render(<DownloadAction release={{ version: "9.9.9", url: "https://example.com/v9.9.9" }} id="test" />);
    expect(screen.getByRole("link", { name: "Baixar a versão beta" })).toHaveAttribute("href", "https://example.com/v9.9.9");
    expect(screen.getByText(/Versão 9\.9\.9/)).toBeInTheDocument();
  });
});
