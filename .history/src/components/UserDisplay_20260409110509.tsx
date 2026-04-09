import type { JSX } from "react";

export function UserDisplay({
  user: { name, age },
}: {
  user: { name: string; age: number };
}): JSX.Element {
  return (
    <div>
      <h1>Name: {name}</h1>
      <h2>Age: {age}</h2>
    </div>
  );
}
