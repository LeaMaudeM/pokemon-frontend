import type { JSX } from "react";

export function ListPokemons({
  pokemons,
}: {
  pokemons: string[];
}): JSX.Element {
  const listItems = usernames.map((username) => (
    <div key={username}>{username}</div>
  ));

  return <div>{listItems}</div>;
}
