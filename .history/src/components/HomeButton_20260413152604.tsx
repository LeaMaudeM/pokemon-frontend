import type { JSX } from "react";
import { useNavigate } from "react-router";

export function HomeButton(): JSX.Element {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };

  return <button onClick={handleClick}>Home</button>;
}
