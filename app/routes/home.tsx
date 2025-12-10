import { Link } from "react-router";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <>
      <p>
        <Link to="/posts">Log In</Link>
      </p>
      <p>
        <Link to="/badroute">Broken Route Because No Type Safe</Link>
      </p>
    </>
  );
}
