import { expect, it } from "vitest";
import type { ExtractedOffer, OfferExtractor } from "../index.ts";

/** Ce que tout extracteur d'offres garantit. Une URL connue est fournie par l'appelant. */
export interface OfferExtractorUnderTest {
  readonly extractor: OfferExtractor;
  readonly known: { readonly url: string; readonly title: string };
}

// Suite partagée, non découverte seule (pas de suffixe .test) : appelée par le test du fake (just unit)
// et par celui de l'adaptateur réel (just integration-live).
export const offerExtractorContract = (make: () => OfferExtractorUnderTest): void => {
  it("extrait le titre d'une offre connue", async () => {
    const { extractor, known } = make();
    const offer: ExtractedOffer | undefined = await extractor.extract(known.url);
    expect(offer?.title).toBe(known.title);
  });

  it("retourne undefined pour une URL inconnue", async () => {
    const { extractor } = make();
    expect(await extractor.extract("https://exemple.invalide/offre-inexistante-0000")).toBeUndefined();
  });
};
