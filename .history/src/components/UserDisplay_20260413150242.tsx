import type { JSX } from "react";

// Nowhere in the instructions it is stated to create this method. However, when
// looking through the answer slides, it showed up and was indeed the only component
// that implemented the idea of "destructuring props". So I created it.
export function GreetingUser({
  user: { name },
}: {
  user: { name: string };
}): JSX.Element {
  return (
    <div>
      <h1>Hello {name}!</h1>
    </div>
  );
}
