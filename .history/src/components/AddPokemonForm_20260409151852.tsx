import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";

export function AddPokemonForm(): JSX.Element {
  const nameRef = useRef<HTMLInputElement>(null);
  const typeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault(); // prevent page reload

    alert(nameRef.current?.value || "none");
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Name..." ref={nameRef} required />
      <button type="submit">Submit</button>
    </form>
  );
}
