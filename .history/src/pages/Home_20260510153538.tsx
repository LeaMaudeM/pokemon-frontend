import type { JSX } from "react";
import GatedHome from "./GatedHome";
import { NameForm } from "../components/NameForm";
import { useCookies } from "react-cookie";

function Home(): JSX.Element {
  const [cookies, setCookie, removeCookie] = useCookies(['cookie-name']);

  return (
    <>
      {cookies["cookie-name"] ? <GatedHome /> : <NameForm />}
    </>
  );
}

export default Home;
