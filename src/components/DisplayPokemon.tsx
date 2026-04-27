import { useEffect, type JSX } from "react";
import type { Pokemon } from "./Pokemon.tsx";
import Card from "./Card.tsx";

export function DisplayPokemon(props: {
  pokemon: Pokemon | undefined;
  imageUrl: string | undefined;
}): JSX.Element {
  useEffect(() => {
    if (props.pokemon?.name === "Bulbasaur") {
      throw new Error();
    }
  });

  return (
    <>
      {props.pokemon ? (
        <Card image={props.imageUrl || ""}>
          <div>Name: {props.pokemon.name}</div>
          <div>Type: {props.pokemon.type}</div>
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
