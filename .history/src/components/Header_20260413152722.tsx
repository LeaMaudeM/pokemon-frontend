import type { JSX } from "react";
import { Link } from "react-router";
import { HomeButton } from "./HomeButton";

function Header(): JSX.Element {
  return (
    <>
      <div style={{ textAlign: "right" }}>
        <HomeButton />
      </div>
      <Link to="/">Visit Home</Link>
      <Link to="/about/:employee">About Us</Link>
      <Link to="/contact">Contact Us</Link>
    </>
  );
}

export default Header;
