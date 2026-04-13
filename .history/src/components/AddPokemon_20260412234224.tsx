import { AddPokemonForm } from "./AddPokemonForm";
import { DisplayPokemon } from "./DisplayPokemon";
import { useState } from "react";
import type { JSX } from "react";
import type { Pokemon } from "./Pokemon";

export function AddPokemon(): JSX.Element {
  const [added, setAdded] = useState<Pokemon>();

  return (
    <>
      <AddPokemonForm setAdded={setAdded} />
      <DisplayPokemon
        pokemon={added}
        heading="Here is the newly added Pokemon: "
      />
    </>
  );
}
