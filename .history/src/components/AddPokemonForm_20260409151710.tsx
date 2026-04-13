import { useRef } from "react";
import type { JSX } from "react";

/** Component that lets the user enter in a name and then displays that name in an alert
 *  Returns JSX containing the form.
 */
export function NameForm(): JSX.Element {
  const nameRef = useRef<HTMLInputElement>(null);

  /** Handler method that displays the name entered in the form in an alert */
  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault(); // prevent page reload

    alert(nameRef.current?.value || "none");
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Name..." ref={nameRef} required />
      <button type="submit">Submit</button>
    </form>
  );
}
