import type { JSX } from "react";
import { useParams } from "react-router-dom";

function About(): JSX.Element {
  const { employee } = useParams();

  return (
    <>
      <h1>
        Read more about
        {employee === "Jane" && (
          <h1> Jane, who is a software architect that loves Jenga, </h1>
        )}
        here:
      </h1>
      <h2>https://example.com/about</h2>
    </>
  );
}

export default About;
