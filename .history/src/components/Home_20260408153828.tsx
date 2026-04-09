import type { JSX } from "react";

function Home(): JSX.Element {
  return (
    <div>
      <h1>Welcome to our Pokemon App!</h1>
      <a href="http://localhost:1339/userExperiences/1">Fetch Bulbasaur here</a>
    </div>
  );
}

export default Home;
