import type { JSX } from "react";

export function UserDisplay({
  user: { name, age },
}: {
  user: { name: string; age: number };
}): JSX.Element {}
