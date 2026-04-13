import type { JSX } from "react";
import { Link, NavLink } from "react-router";
import { HomeButton } from "./HomeButton";

function Header(): JSX.Element {
  return (
    <>
      <div style={{ textAlign: "right" }}>
        <HomeButton />
      </div>
      <Link to="/">Visit Home</Link>
      <NavLink
        style={({ isActive }) =>
          isActive ? { color: "pink" } : { color: "blue" }
        }
        to="/"
      >
        Visit Home
      </NavLink>
      <Link to="/about/:employee">About Us</Link>
      <Link to="/contact">Contact Us</Link>
    </>
  );
}

export default Header;
