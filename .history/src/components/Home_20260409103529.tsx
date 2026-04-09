import type { JSX } from "react";
import { useState } from "react";

interface Pokemon {
  name: string;
  type: string;
}

function Home(): JSX.Element {
  const [pokemon, setPokemon] = useState<Pokemon>();

  const callGetPokemon = async () => {
    const response = await fetch(
      "http://localhost:1339/pokemon/getSingle/Bulbasaur",
      { method: "GET" },
    );
    const result = await response.json();
    setPokemon(result);
  };

  return (
    <div>
      <h1>Welcome to our Pokemon App!</h1>
      <button onClick={callGetPokemon}>Get Pokemon Bulbasaur</button>

      {pokemon ? (
        <>
          <h1></h1>
          <h2>Pokemon Details:</h2>
          <h2>Name: {pokemon.name}</h2>
          <p>Type: {pokemon.type}</p>
        </>
      ) : (
        <h2>No Pokemon data yet.</h2>
      )}
    </div>
  );
}

export default Home;
