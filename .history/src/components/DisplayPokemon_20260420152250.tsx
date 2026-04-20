import type { JSX } from "react";
import type { Pokemon } from "./Pokemon.tsx";
import Card from "./Card.tsx";

export function DisplayPokemon(props: {
  pokemon: Pokemon | undefined;
  imageUrl: string | undefined;
}): JSX.Element {
  return (
    <>
      {props.pokemon ? (
        <Card image={props.pokemon.imageUrl}>
          <h2></h2>
          <h2>Pokemon Details:</h2>
          <div>Name: {props.pokemon.name}</div>
          <div>Type: {props.pokemon.type}</div>
          <div>{props.pokemon.imageUrl}</div>
          <h2></h2>
        </Card>
      ) : (
        <>
          <h2></h2>
          <h2>No Pokemon data yet.</h2>
        </>
      )}
    </>
  );
}
