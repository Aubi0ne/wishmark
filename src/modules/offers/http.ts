import type { OfferExtractor } from "./port.ts";

/** Adaptateur réel : `GET <endpointUrl>?url=<url>` -> `{ "title": string, "priceCents"?: number }`, 404 si inconnu. */
export const httpOfferExtractor = (endpointUrl: string): OfferExtractor => ({
  extract: async (url) => {
    const separator = endpointUrl.includes("?") ? "&" : "?";
    const response = await fetch(`${endpointUrl}${separator}url=${encodeURIComponent(url)}`);
    if (response.status === 404) return undefined;
    if (!response.ok) throw new Error(`extracteur : GET ?url=${url} -> ${String(response.status)}`);
    // Entrée externe validée au point d'entrée (STD-011).
    const body: unknown = await response.json();
    if (typeof body !== "object" || body === null || !("title" in body) || typeof body.title !== "string") {
      throw new Error(`extracteur : réponse inattendue pour ${url}`);
    }
    if ("priceCents" in body && body.priceCents !== undefined) {
      if (typeof body.priceCents !== "number" || !Number.isInteger(body.priceCents)) {
        throw new Error(`extracteur : priceCents invalide pour ${url}`);
      }
      return { title: body.title, priceCents: body.priceCents };
    }
    return { title: body.title };
  },
});
