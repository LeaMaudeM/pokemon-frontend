import type { JSX } from "react";
import { SinglePokemon } from "./SinglePokemon";
import { DisplayList } from "./DisplayList";

function Home(): JSX.Element {
  return (
    <div>
      <h1>Welcome to our Pokemon App!</h1>
      <SinglePokemon />
      <DisplayList />
    </div>
  );
}

export default Home;
