import type { JSX } from "react";
import { SinglePokemon } from "../components/SinglePokemon";
import { AllPokemons } from "../components/AllPokemons";
import { DisplayList } from "../components/DisplayList";
import { GreetingUser } from "../components/UserDisplay";
import { AddPokemon } from "../components/AddPokemon";
import { UpdatePokemon } from "../components/UpdatePokemon";
import { useLocation, useSearchParams } from "react-router-dom";

function Home(): JSX.Element {
  const [searchParams] = useSearchParams();
  const { state } = useLocation();

  const name: string | null = searchParams.get("name");
  const user: { name: string } = {
    name: name || "Guest",
  };

  return (
    <div>
      <GreetingUser user={user} />
      <h1>Welcome to our Pokemon App!</h1>
      <SinglePokemon />
      <AllPokemons />
      <DisplayList />
      <AddPokemon />
      <UpdatePokemon />
    </div>
  );
}

export default Home;
