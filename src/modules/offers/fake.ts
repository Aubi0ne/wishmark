import type { ExtractedOffer, OfferExtractor } from "./port.ts";

/** Le seul fake d'extraction d'offres (STD-037) : en mémoire, vérifié par la même suite de contrat que le réel. */
export const fakeOfferExtractor = (offers: Readonly<Record<string, ExtractedOffer>>): OfferExtractor => ({
  extract: (url) => Promise.resolve(Object.hasOwn(offers, url) ? offers[url] : undefined),
});
