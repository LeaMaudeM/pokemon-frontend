import {NavLink, useResolvedPath, useMatch} from "react-router";

function NavButton(props: { to: string; label: string }) {
    let resolved = useResolvedPath(props.to);
    let match = useMatch({ path: resolved.pathname, end: true });

    const buttonStyle = {
        backgroundColor: "darkgreen",
        border: "none",
        color: "white",
        padding: "15px 32px",
        textAlign: "center",
        textDecoration: "none",
        display: "inline-block",
        fontSize: "16px",
    };
    const activeButtonStyle = {
        backgroundColor: "lightgreen",
        border: "none",
        color: "black",
        padding: "15px 32px",
        textAlign: "center",
        textDecoration: "none",
        display: "inline-block",
        fontSize: "16px",
    };

    return (
        <NavLink to={props.to}>
            <button style={match ? activeButtonStyle : buttonStyle}>
                <p>{props.label}</p>
            </button>
        </NavLink>
    );
}