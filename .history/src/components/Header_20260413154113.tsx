import type { JSX } from "react";
import { Link, NavLink } from "react-router";
import { HomeButton } from "./HomeButton";

function Header(): JSX.Element {
  return (
    <>
      <div style={{ textAlign: "right" }}>
        <HomeButton />
      </div>
      <NavLink
        style={({ isActive }) =>
          isActive ? { color: "pink" } : { color: "blue" }
        }
        to="/"
      >
        Visit Home
      </NavLink>
      <NavLink
        style={({ isActive }) =>
          isActive ? { color: "pink" } : { color: "blue" }
        }
        to="/about/:employee"
      >
        About Us
      </NavLink>
      <Link to="/contact">Contact Us</Link>
      <NavLink
        style={({ isActive }) =>
          isActive ? { color: "pink" } : { color: "blue" }
        }
        to="/about/:employee"
      >
        Contact Us
      </NavLink>
    </>
  );
}

export default Header;
