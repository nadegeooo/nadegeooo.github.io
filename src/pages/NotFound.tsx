import { Link } from "react-router-dom";
import { SinglePage } from "../components/Layout";

export function NotFound() {
  return (
    <SinglePage title="Page not found">
      <p>Sorry, this page doesn't exist. Try the <Link to="/">home page</Link>.</p>
    </SinglePage>
  );
}
