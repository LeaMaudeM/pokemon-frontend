import { Link, useLocation } from "react-router-dom";

function UserError() {
  const { state } = useLocation();

  return (
    <div>
      <h1>Oops! An error occurred on your end!</h1>
    </div>
  );
}
