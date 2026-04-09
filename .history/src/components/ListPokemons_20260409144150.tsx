import type { JSX } from "react";
import type { Pokemon } from "./Pokemon.tsx";

export function ListPokemons({
  pokemons,
}: {
  pokemons: Pokemon[];
}): JSX.Element {
  const listItems = usernames.map((username) => (
    <div key={username}>{username}</div>
  ));

  return <div>{listItems}</div>;
}
