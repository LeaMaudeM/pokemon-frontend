import type { JSX } from "react";

function HomeButton(): JSX.Element {
  return (
    <button
      onClick={() => {
        window.location.href = "/">;
      }}
  );
}

export default HomeButton;
