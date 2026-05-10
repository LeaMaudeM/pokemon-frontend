import { useRef, JSX, SubmitEvent } from "react";
import { useCookies } from "react-cookie";

export function NameForm(): JSX.Element {
    const nameRef = useRef<HTMLInputElement>(null);
    const [cookies, setCookie] = useCookies(['name']);
}