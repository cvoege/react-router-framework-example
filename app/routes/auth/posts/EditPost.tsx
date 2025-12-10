import { loadPost } from "~/api";
import type { Route } from "./+types/EditPost";
import { Link } from "react-router";

export const clientLoader = ({ params }: Route.LoaderArgs) =>
  loadPost(params.id);

export default function Component({ loaderData }: Route.ComponentProps) {
  const { post } = loaderData;
  return (
    <div>
      <h3>This is the edit page for {post.id}</h3>
      <div>
        <Link to={`/posts/${post.id}`}>Back to post</Link>
      </div>
    </div>
  );
}
