import type { JSX } from "react";
import { SinglePokemon } from "./SinglePokemon";

function Home(): JSX.Element {
  return (
    <div>
      <h1>Welcome to our Pokemon App!</h1>
      <SinglePokemon />
    </div>
  );
}

export default Home;
