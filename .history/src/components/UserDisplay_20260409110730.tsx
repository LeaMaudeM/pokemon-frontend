import type { JSX } from "react";

// Nowhere in the instrctions it is stated to create this method. However, when
// looking through the answer slides, it showed up and was indeed the only component
// that implemented the idea of "destructuring props". So I created it.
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
