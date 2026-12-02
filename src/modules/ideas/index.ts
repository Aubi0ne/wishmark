import { normalizeIdeaTitle } from "./lib/normalize.ts";

export const formatIdeaLabel = (rawTitle: string): string => {
  const clean = normalizeIdeaTitle(rawTitle);
  return clean === "" ? "Nouvelle idée" : clean;
};
