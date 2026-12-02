import { describe } from "vitest";
import { fakeOfferExtractor } from "../index.ts";
import { offerExtractorContract } from "./offer-extractor.contract.ts";

describe("extracteur d'offres en mémoire", () => {
  offerExtractorContract(() => ({
    extractor: fakeOfferExtractor({
      "https://exemple.test/casque-audio": { title: "Casque audio", priceCents: 12_900 },
    }),
    known: { url: "https://exemple.test/casque-audio", title: "Casque audio" },
  }));
});
