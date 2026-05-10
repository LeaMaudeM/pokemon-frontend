import type { JSX } from "react";
import { NavButton } from "./NavButton";
import { useCookies } from "react-cookie";
import { LanguageButton } from "./LanguageButton";

function Header(): JSX.Element {
  const [cookies] = useCookies(['name']);

  return (
    <div>
      <div>
        <NavButton to="/" label="Home" />
        <NavButton to="/about/:employee" label="About Us" />
        <NavButton to="/contact" label="Contact Us" />
      </div>
      {cookies.name && <span>Welcome {cookies.name}.</span>}
      <LanguageButton />
    </div>
  );
}

export default Header;
