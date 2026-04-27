import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";
import type { Pokemon } from "./Pokemon";
import { useNavigate } from "react-router-dom";

export function AddPokemonForm({
  setAdded,
}: {
  setAdded: (val: Pokemon) => void;
}): JSX.Element {
  const nameRef = useRef<HTMLInputElement>(null);
  const typeRef = useRef<HTMLInputElement>(null);
  const imageUrlRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const response = await fetch("http://localhost:1339/pokemon/add", {
      method: "POST",
      body: JSON.stringify({
        name: nameRef.current?.value || "",
        type: typeRef.current?.value || "",
        imageUrl: imageUrlRef.current?.value || "",
      }),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    });
    const result = await response.json();
    if (response.status === 400 || response.status === 500) {
      navigate("/", { state: { errorMessage: result.errorMessage } });
    } else if (response.status === 500) {
      navigate("/", {
        state: { errorMessage: result.errorMessage },
      });
    } else {
      setAdded(result);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name </label>
      <input type="text" placeholder="Name..." ref={nameRef} required />

      <label htmlFor="type"> Type </label>
      <input type="text" placeholder="Type..." ref={typeRef} required />

      <label htmlFor="imageUrl">Image URL </label>
      <input
        type="text"
        placeholder="Image URL..."
        ref={imageUrlRef}
        required
      />
      <button type="submit"> Add Pokemon</button>
    </form>
  );
}
