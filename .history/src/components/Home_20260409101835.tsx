import type { JSX } from "react";

const callGetPokemon = async () => {
  const response = await fetch(
    "http://localhost:1339/pokemon/getSingle/Bulbasaur",
    { method: "GET" },
  );
  const result = await response.json();
  alert(JSON.stringify(result));
};

function Home(): JSX.Element {
  return (
    <div>
      <h1>Welcome to our Pokemon App!</h1>
      <button onClick={callGetPokemon}>Get Pokemon Eevee</button>
      <a href="http://localhost:1339/pokemon/getSingle/Bulbasaur">
        Fetch Bulbasaur
      </a>
    </div>
  );
}

export default Home;
