import type { JSX } from "react";
import type { useState } from "react";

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
    alert(JSON.stringify(result));
  };

  return (
    <div>
      <h1>Welcome to our Pokemon App!</h1>
      <button onClick={callGetPokemon}>Get Pokemon Bulbasaur</button>
    </div>
  );
}

export default Home;
