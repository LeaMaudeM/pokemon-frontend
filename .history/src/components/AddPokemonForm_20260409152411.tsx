import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";

export function AddPokemonForm(): Promise<JSX.Element> {
  const nameRef = useRef<HTMLInputElement>(null);
  const typeRef = useRef<HTMLInputElement>(null);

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
  };
  const result = await response.json();
  setAdded(result);

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Name..." ref={nameRef} required />
      <button type="submit">Submit</button>
    </form>
  );
}
