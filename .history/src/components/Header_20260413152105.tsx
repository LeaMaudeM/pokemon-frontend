import type { JSX } from "react";
import { Link } from "react-router";

function Header(): JSX.Element {
  return (
    <>
      <Link to="/">Home</Link>
      <Link to="/">Visit Home</Link>
      <Link to="/about/:employee">About Us</Link>
      <Link to="/contact">Contact Us</Link>
    </>
  );
}

export default Header;
