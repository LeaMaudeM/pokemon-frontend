import type { JSX } from "react";
import { Link } from "react-router";

function Header(): JSX.Element {
  return (
    <>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </>
  );
}

export default Header;
