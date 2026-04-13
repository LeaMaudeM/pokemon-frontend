import type { JSX } from "react";
import { NavLink, useNavigate } from "react-router";

export function HomeButton(): JSX.Element {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/");
  };
  const buttonStyle = {
    backgroundColor: "blue",
    border: "none",
    color: "white",
    padding: "15px 32px",
    textAlign: "center",
    textDecoration: "none",
    display: "inline-block",
    fontSize: "16px",
  };

  return (
    <NavLink
      to="/"
      style={{
        backgroundColor: "blue",
        border: "none",
        color: "white",
        padding: "15px 32px",
        textAlign: "center",
        textDecoration: "none",
        display: "inline-block",
        fontSize: "16px",
      }}
      onClick={handleClick}
    >
      Home
    </NavLink>
  );
}
