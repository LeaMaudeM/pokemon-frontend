import type { JSX } from "react";
import { SinglePokemon } from "../components/SinglePokemon";
import { AllPokemons } from "../components/AllPokemons";
import { DisplayList } from "../components/DisplayList";
import { GreetingUser } from "../components/UserDisplay";
import { AddPokemon } from "../components/AddPokemon";
import { UpdatePokemon } from "../components/UpdatePokemon";
import { useLocation, useSearchParams } from "react-router-dom";
import { Alert } from "react-bootstrap";
import { useCookies } from "react-cookie";

function GatedHome(): JSX.Element {
    const [searchParams] = useSearchParams();
    const { state } = useLocation();

    const [cookies] = useCookies['name'];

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
            <h1>Welcome to our Pokemon App!</h1>
            <SinglePokemon />
            <AllPokemons />
            <DisplayList />
            <AddPokemon />
            <UpdatePokemon />
        </>
    );
}

export default GatedHome;
