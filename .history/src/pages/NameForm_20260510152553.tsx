import { useRef, JSX, SubmitEvent } from "react";
import { useCookies } from "react-cookie";

export function NameForm(): JSX.Element {
    const nameRef = useRef<HTMLInputElement>(null);
    const [cookies, setCookie] = useCookies(['name']);

    const handleSubmit = async (event: SubmitEvent) => {
        event.preventDefault();
        setCookie("name", nameRef.current?.value);
    }
}