import type { JSX } from "react";
import { useParams } from "react-router-dom";

function About(): JSX.Element {
  const { employee } = useParams();

  return (
    <>
      <h1>Read more about us here:</h1>
      <h2>https://example.com/about</h2>
    </>
  );
}

export default About;
