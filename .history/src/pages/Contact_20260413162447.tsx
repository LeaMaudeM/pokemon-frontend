import type { JSX } from "react";
import ContactModule from "./ContactModule.css";

function Contact(): JSX.Element {
  return (
    <div style={ContactModule}>
      <h1>Questions? Contact us @</h1>
      <h2>example@email.com</h2>
    </div>
  );
}

export default Contact;
