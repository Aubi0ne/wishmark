import { describe } from "vitest";
import { httpOfferExtractor } from "../index.ts";
import { offerExtractorContract } from "./offer-extractor.contract.ts";

// Projet Vitest `live` (just integration-live) : contre le vrai service ou sa sandbox. Jamais sauté :
// sans configuration, il échoue en disant quoi fournir.
const env = (name: string): string => {
  const value = process.env[name];
  if (value === undefined || value === "") {
    throw new Error(
      `${name} absent : just integration-live exige l'extracteur réel (OFFER_EXTRACTOR_URL, OFFER_KNOWN_URL, OFFER_KNOWN_TITLE)`,
    );
  }
  return value;
};

describe("extracteur d'offres HTTP réel", () => {
  offerExtractorContract(() => ({
    extractor: httpOfferExtractor(env("OFFER_EXTRACTOR_URL")),
    known: { url: env("OFFER_KNOWN_URL"), title: env("OFFER_KNOWN_TITLE") },
  }));
});
