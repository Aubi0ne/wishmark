import { assert, constantFrom, property, string } from "fast-check";
import { expect, it } from "vitest";
import { formatIdeaLabel } from "../index.ts";

// Invariants de formatIdeaLabel sur des chaînes arbitraires (STD-039). Graine fixe : rejouable (STD-032).
const runs = { seed: 20_261_202, numRuns: 200 };
const blanks = string({ unit: constantFrom(" ", "\t", "\n") });

it("des blancs autour du titre ne changent pas le libellé", () => {
  assert(
    property(string(), blanks, blanks, (raw, before, after) => {
      expect(formatIdeaLabel(`${before}${raw}${after}`)).toBe(formatIdeaLabel(raw));
    }),
    runs,
  );
});

it("le formatage est idempotent et ne renvoie jamais de libellé vide", () => {
  assert(
    property(string(), (raw) => {
      const label = formatIdeaLabel(raw);
      expect(label.trim().length).toBeGreaterThan(0);
      expect(formatIdeaLabel(label)).toBe(label);
    }),
    runs,
  );
});
