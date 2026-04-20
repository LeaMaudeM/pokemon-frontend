import type { JSX } from "react";
import { useState } from "react";
import { DisplayPokemon } from "./DisplayPokemon";
import type { Pokemon } from "./Pokemon.tsx";

export function SinglePokemon(): JSX.Element {
  const [pokemon, setPokemon] = useState<Pokemon>();

  const callGetPokemon = async () => {
    const response = await fetch(
      "http://localhost:1339/pokemon/single/Bulbasaur",
      { method: "GET" },
    );
    const result = await response.json();
    setPokemon(result);
  };

  return (
    <div>
      <button onClick={callGetPokemon}>Get Pokemon Bulbasaur</button>
      <DisplayPokemon pokemon={pokemon} pokemonImageUrl={pokemon?.imageUrl} />
    </div>
  );
}
