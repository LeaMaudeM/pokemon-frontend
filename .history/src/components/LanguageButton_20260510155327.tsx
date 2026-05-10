import { JSX, useEffect } from "react";
import { Button } from "react-bootstrap";
import { useCookies } from "react-cookie";

export function LanguageButton(): JSX.Element {
    const [cookies, setCookies] = useCookies(['lang']);
}