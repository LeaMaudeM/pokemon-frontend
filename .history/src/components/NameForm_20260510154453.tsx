import { useRef } from "react";
import type { SubmitEvent, JSX } from "react";
import { useCookies } from "react-cookie";

export function NameForm(): JSX.Element {
    const nameRef = useRef<HTMLInputElement>(null);
    const [, setCookie] = useCookies(['name']);

    const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();
        setCookie("name", nameRef.current?.value);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Name..." ref={nameRef} required />
            <button type="submit">Submit</button>
        </form>
    )
}