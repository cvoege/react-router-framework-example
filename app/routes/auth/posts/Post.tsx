import { loadPost } from "~/api";
import type { Route } from "./+types/Post";
import { Link } from "react-router";

export const clientLoader = ({ params }: Route.LoaderArgs) =>
  loadPost(params.id);

export default function Component({ loaderData }: Route.ComponentProps) {
  const { post } = loaderData;
  return (
    <div>
      <h3>{post.name}</h3>
      <p>{post.description}</p>
      <div>
        <Link to={`/posts/${post.id}/edit`}>Edit</Link>
      </div>
    </div>
  );
}
