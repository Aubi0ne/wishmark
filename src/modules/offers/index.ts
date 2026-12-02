// Extracteur d'offres : un port externe (STD-037). L'adaptateur HTTP parle au service réel,
// le fake le remplace partout ailleurs ; une même suite de contrat les vérifie tous les deux.
export type { ExtractedOffer, OfferExtractor } from "./port.ts";
export { httpOfferExtractor } from "./http.ts";
export { fakeOfferExtractor } from "./fake.ts";
