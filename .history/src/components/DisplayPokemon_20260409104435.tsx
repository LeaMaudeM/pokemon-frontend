import type { JSX } from "react";
import { Pokemon } from "./Pokemon.tsx";

export function DisplayPokemon(): JSX.Element {
  return (
    <div>
      {pokemon ? (
        <>
          <h2></h2>
          <h2>Pokemon Details:</h2>
          <h3>Name: {pokemon.name}</h3>
          <h3>Type: {pokemon.type}</h3>
        </>
      ) : (
        <>
          <h2></h2>
          <h2>No Pokemon data yet.</h2>
        </>
      )}
    </div>
  );
}
