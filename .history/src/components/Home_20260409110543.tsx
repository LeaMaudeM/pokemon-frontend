import type { JSX } from "react";
import { SinglePokemon } from "./SinglePokemon";
import { DisplayList } from "./DisplayList";
import type { UserDisplay } from "./UserDisplay";

function Home(): JSX.Element {
  const user: { name: string; age: number } = { name: "Alice", age: 30 };

  return (
    <div>
      <h1>Welcome to our Pokemon App!</h1>
      <SinglePokemon />
      <DisplayList />
      <UserDisplay user={user} />
    </div>
  );
}

export default Home;
