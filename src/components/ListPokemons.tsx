import type { JSX } from "react";
import type { Pokemon } from "./Pokemon.tsx";
import Card from "./Card.tsx";

export function ListPokemons({
  pokemons,
}: {
  pokemons: Pokemon[];
}): JSX.Element {
  return (
    <Card>
      <h2></h2>
      <h2>List of Pokemons:</h2>
      <div>
        {pokemons.map((pokemon) => (
          <div key={pokemon._id}>
            {pokemon.name} is from the type {pokemon.type}.
          </div>
        ))}
      </div>
      <h2></h2>
    </Card>
  );
}
