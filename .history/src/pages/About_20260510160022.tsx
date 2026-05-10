import type { JSX } from "react";
import { useParams } from "react-router-dom";

function About(): JSX.Element {
  const { employee } = useParams();

  const content = {
    en: {
      Jane: "Jane, who is a software architect that loves Jenga,",
      John: "John, who is a software engineer that loves Python,",
      readMore: "Read more about",
      here: "here"
    },
    fr: {
      Jane: "Jane, who is a software architect that loves Jenga,",
      John: "John, who is a software engineer that loves Python,",
      readMore: "Read more about",
      here: "here"
    }
  }

  return (
    <>
      <h2>
        Read more about{" "}
        {employee === "Jane" && (
          <h2>Jane, who is a software architect that loves Jenga,</h2>
        )}
        {employee === "John" && (
          <h2>John, who is a software engineer that loves Python,</h2>
        )}{" "}
        here:
      </h2>
      <h2>https://example.com/about</h2>
    </>
  );
}

export default About;
