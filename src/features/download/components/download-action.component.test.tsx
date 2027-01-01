import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DownloadAction } from "./download-action.component";

describe("DownloadAction", () => {
  it("sem versão publicada, fica desligado e explica", () => {
    render(<DownloadAction release={null} id="test" />);
    expect(screen.getByRole("button", { name: "Baixar a versão beta" })).toBeDisabled();
    expect(screen.getByText("A versão beta ainda não foi publicada.")).toBeInTheDocument();
  });

  it("com versão publicada, baixa o instalador e leva às notas", () => {
    const release = {
      version: "9.9.9",
      installerUrl: "https://example.com/app.exe",
      notesUrl: "https://example.com/v9.9.9",
      downloadSize: "7 MB",
      installedSize: "42 MB",
    };
    render(<DownloadAction release={release} id="test" />);
    expect(screen.getByRole("link", { name: "Baixar a versão beta (42 MB)" })).toHaveAttribute("href", release.installerUrl);
    expect(screen.getByRole("link", { name: /Notas da versão e SHA-256/ })).toHaveAttribute("href", release.notesUrl);
    expect(screen.getByText(/Versão 9\.9\.9.*Ocupa 42 MB depois de instalado, e o download tem 7 MB/)).toBeInTheDocument();
  });
});
