import type { JSX } from "react";
import { SinglePokemon } from "../components/SinglePokemon";
import { AllPokemons } from "../components/AllPokemons";
import { DisplayList } from "../components/DisplayList";
import { UserDisplay } from "../components/UserDisplay";
import { AddPokemon } from "../components/AddPokemon";
import { UpdatePokemon } from "../components/UpdatePokemon";

function Home(): JSX.Element {
  const user: { name: string; age: number } = { name: "Alice", age: 30 };

  return (
    <div>
      <h1>Welcome to our Pokemon App!</h1>
      <SinglePokemon />
      <AllPokemons />
      <DisplayList />
      <UserDisplay user={user} />
      <AddPokemon />
      <UpdatePokemon />
    </div>
  );
}

export default Home;
