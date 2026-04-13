import type { JSX } from "react";
import { Link } from "react-router";
import Home from "../pages/Home";
import { HomeButton } from "./HomeButton";

function Header(): JSX.Element {
  return (
    <>
      <div>
        <Link to="/">Visit Home</Link>
        <Link to="/about/:employee">About Us</Link>
        <Link to="/contact">Contact Us</Link>
      </div>
      <div style={{ textAlign: "right" }}>
        <HomeButton />
      </div>
    </>
  );
}

export default Header;
