import type { JSX } from "react";
import { useNavigate } from "react-router";

function HomeButton(): JSX.Element {
  const navigate = useNavigate();

  return <button onClick={() => navigate("/")}></button>;
}

export default HomeButton;
