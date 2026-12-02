export interface ExtractedOffer {
  readonly title: string;
  readonly priceCents?: number;
}

/** Extracteur d'offre depuis une URL : `undefined` si l'URL est inconnue (404). */
export interface OfferExtractor {
  readonly extract: (url: string) => Promise<ExtractedOffer | undefined>;
}
