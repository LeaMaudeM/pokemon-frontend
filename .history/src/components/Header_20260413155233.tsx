import type { JSX } from "react";
import { NavLink } from "react-router";
import { HomeButton } from "./HomeButton";

function Header(): JSX.Element {
  // const buttonStyle = {
  //   backgroundColor: "blue",
  //   border: "none",
  //   color: "white",
  //   padding: "15px 32px",
  //   textAlign: "center",
  //   textDecoration: "none",
  //   display: "inline-block",
  //   fontSize: "16px",
  // };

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
      <NavLink
        style={({ isActive }) =>
          isActive ? { color: "pink" } : { color: "blue" }
        }
        to="/contact"
      >
        Contact Us
      </NavLink>
    </>
  );
}

export default Header;
