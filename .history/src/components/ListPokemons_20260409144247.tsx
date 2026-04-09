import type { JSX } from "react";
import type { Pokemon } from "./Pokemon.tsx";

export function ListPokemons({
  pokemons,
}: {
  pokemons: Pokemon[];
}): JSX.Element {
  pokemons.map((pokemon) => <div key={pokemon.name}>{pokemon.name}</div>);

  return (
    <div>
      {pokemons.map((pokemon) => (
        <div key={pokemon.name}>{pokemon.name}</div>
      ))}
    </div>
  );
}
