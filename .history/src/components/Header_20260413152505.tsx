import type { JSX } from "react";
import { Link } from "react-router";

function Header(): JSX.Element {
  return (
    <div>
      <div>
        <Link to="/">Visit Home</Link>
        <Link to="/about/:employee">About Us</Link>
        <Link to="/contact">Contact Us</Link>
      </div>
      <div style={{ textAlign: "center" }}></div>
    </div>
  );
}

export default Header;
