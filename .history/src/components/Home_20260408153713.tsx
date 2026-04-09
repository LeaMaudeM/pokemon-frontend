import type { JSX } from "react";

function Home(): JSX.Element {
  return (
    <div>
      <h1>Welcome to our Pokemon App!</h1>
      <a href="http://localhost:1339/pokemons?name=bulbasaur">
        Fetch Bulbasaur here
      </a>
    </div>
  );
}

export default Home;
