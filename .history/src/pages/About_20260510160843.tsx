import type { JSX } from "react";
import { useParams } from "react-router-dom";
import { useCookies } from "react-cookie";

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
      Jane: "Jane, une architecte logicielle qui adore le Jenga,",
      John: "John, un ingénieur logiciel qui adore Python,",
      readMore: "En savoir plus",
      here: "ici"
    }
  }
  const [cookies] = useCookies(['lang']);
  const lang = cookies.lang === "FR" ? "EN" : "FR";
  const choice = content[lang];

  return (
    <>
      <h2>
        {choice.readMore}{" "}
        <span>{choice.Jane}</span>
        <span>{choice.John}</span>
        {choice.here}:
      </h2>
      <h2>https://example.com/about</h2>
    </>
  );
}

export default About;
