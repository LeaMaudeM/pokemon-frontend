import { Link, useLocation } from "react-router-dom";

function SystemError() {
  const { state } = useLocation();

  return (
    <div>
      <h1>Oops!! A system error occurred happened on our end.</h1>
      <p>{state.errorMessage}</p>
      <Link to="/">Go Back to Home.</Link>
    </div>
  );
}

export default SystemError;
