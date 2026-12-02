import { useState } from "react";
import { IdeaPreview } from "../modules/ideas/IdeaPreview.tsx";

export function App() {
  const [title, setTitle] = useState("");
  return (
    <main>
      <h1>WishMark</h1>
      <label>
        Idée cadeau
        <input value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      <IdeaPreview title={title} />
    </main>
  );
}
