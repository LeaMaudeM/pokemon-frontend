import type { JSX } from "react";
import { SinglePokemon } from "../components/SinglePokemon";
import { AllPokemons } from "../components/AllPokemons";
import { DisplayList } from "../components/DisplayList";
import { UserDisplay } from "../components/UserDisplay";
import { AddPokemon } from "../components/AddPokemon";
import { UpdatePokemon } from "../components/UpdatePokemon";
import { useSearchParams } from "react-router-dom";

function Home(): JSX.Element {
  const [searchParams] = useSearchParams();

  const name: string | null = searchParams.get("name");
  const age: string | null = searchParams.get("age");
  const user: { name: string; age: number } = {
    name: name || "Guest",
    age: age ? parseInt(age) : 0,
  };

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
