import { Link } from "react-router-dom";

function SystemError({ errorMessage }: { errorMessage: string }) {
  return (
    <div>
      <h1>Oops!! A system error occurred happened on our end.</h1>
      <p>{errorMessage}</p>
      <Link to="/">Go Back to Home.</Link>
    </div>
  );
}

export default SystemError;
