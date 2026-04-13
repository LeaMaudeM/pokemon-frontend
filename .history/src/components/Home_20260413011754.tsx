import type { JSX } from "react";
import { SinglePokemon } from "./SinglePokemon";
import { AllPokemons } from "./AllPokemons";
import { DisplayList } from "./DisplayList";
import { UserDisplay } from "./UserDisplay";
import { AddPokemon } from "./AddPokemon";
import { UpdatePokemon } from "./UpdatePokemon";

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
