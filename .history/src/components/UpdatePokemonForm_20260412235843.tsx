import { useRef, useState } from "react";
import type { JSX, SubmitEvent } from "react";
import type { Pokemon } from "./Pokemon";

export function UpdatePokemonForm({
  setUpdated,
}: {
  setUpdated: (val: Pokemon) => void;
}): JSX.Element {
  const [oldName, setOldName] = useState<string | null>(null);
  const [oldType, setOldType] = useState<string | null>(null);
  const [oldName, setOldName] = useState<string | null>(null);
  const [oldName, setOldName] = useState<string | null>(null);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const response = await fetch("http://localhost:1339/pokemon/add", {
      method: "POST",
      body: JSON.stringify({
        name: nameRef.current?.value || "",
        type: typeRef.current?.value || "",
      }),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    });
    const result = await response.json();
    setAdded(result);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name </label>
      <input type="text" placeholder="Name..." ref={nameRef} required />

      <label htmlFor="type"> Type </label>
      <input type="text" placeholder="Type..." ref={typeRef} required />
      <button type="submit"> Add Pokemon</button>
    </form>
  );
}
