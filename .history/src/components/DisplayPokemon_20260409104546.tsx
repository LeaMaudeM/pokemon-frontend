import type { JSX } from "react";
import type { Pokemon } from "./Pokemon.tsx";

export function DisplayPokemon(props: {
  pokemon: Pokemon | undefined;
}): JSX.Element {
  return (
    <div>
      {props.pokemon ? (
        <>
          <h2></h2>
          <h2>Pokemon Details:</h2>
          <h3>Name: {props.pokemon.name}</h3>
          <h3>Type: {props.pokemon.type}</h3>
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
