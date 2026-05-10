import { useEffect } from "react";
import type { JSX } from "react";
import { Button } from "react-bootstrap";
import { useCookies } from "react-cookie";

export function LanguageButton(): JSX.Element {
    const [cookies, setCookies] = useCookies(['lang']);

    const toggleLanguage = () => {
        setCookies("lang", cookies.lang === "EN" ? "FR" : "EN")
    };

    useEffect(() => {
        toggleLanguage();
    }, []);

    return (
        <Button variant="outline-primary" size="sm" onClick={toggleLanguage}>
            {cookies.lang}
        </Button>
    )
}