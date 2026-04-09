import type { JSX } from "react";
import type { Pokemon } from "./Pokemon.tsx";

export function ListPokemons({
  pokemons,
}: {
  pokemons: Pokemon[];
}): JSX.Element {
  return (
    <div>
      {pokemons.map((pokemon) => (
        <div key={pokemon._id}>
          {pokemon.name} is from the type {pokemon.type}.
        </div>
      ))}
    </div>
  );
}
