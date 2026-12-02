import { formatIdeaLabel } from "./index.ts";

export function IdeaPreview({ title }: { readonly title: string }) {
  return <h2>{formatIdeaLabel(title)}</h2>;
}
