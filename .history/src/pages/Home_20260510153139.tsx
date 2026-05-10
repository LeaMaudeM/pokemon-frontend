import type { JSX } from "react";
import { SinglePokemon } from "../components/SinglePokemon";
import { AllPokemons } from "../components/AllPokemons";
import { DisplayList } from "../components/DisplayList";
import { GreetingUser } from "../components/UserDisplay";
import { AddPokemon } from "../components/AddPokemon";
import { UpdatePokemon } from "../components/UpdatePokemon";
import GatedHome from "./GatedHome";
import { NameForm } from "../components/NameForm";
import { useLocation, useSearchParams } from "react-router-dom";
import { Alert } from "react-bootstrap";
import { useCookies } from "react-cookie";

function Home(): JSX.Element {
  const [searchParams] = useSearchParams();
  const { state } = useLocation();

  const [cookies, setCookie, removeCookie] = useCookies(['cookie-name']);

  const name: string | null = searchParams.get("name");
  const user: { name: string } = {
    name: name || "Guest",
  };

  return (
    <>
      {state && state.errorMessage && (
        <Alert variant="danger">{state.errorMessage}</Alert>
      )}
      <GreetingUser user={user} />
      <h1>Welcome to our Pokemon App {cookies["cookie-name"]}!</h1>
      <SinglePokemon />
      <AllPokemons />
      <DisplayList />
      <AddPokemon />
      <UpdatePokemon />
      {cookies["cookie-name"] ? <GatedHome /> : <NameForm />}
    </>
  );
}

export default Home;
