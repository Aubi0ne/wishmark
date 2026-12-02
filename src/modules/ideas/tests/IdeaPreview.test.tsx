import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { IdeaPreview } from "../IdeaPreview.tsx";

it("affiche le titre formaté de l'idée", () => {
  render(<IdeaPreview title="Casque audio" />);
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Casque audio");
});

it("affiche le libellé par défaut quand le champ est vide", () => {
  render(<IdeaPreview title="  " />);
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Nouvelle idée");
});
