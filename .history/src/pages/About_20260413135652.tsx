import type { JSX } from "react";

export function Home(): JSX.Element {
  const user: { name: string; age: number } = { name: "Alice", age: 30 };

  return <h1>About Us</h1>;
}
