import { loadPost } from "~/api";
import type { Route } from "./+types/EditPost";
import { Link } from "react-router";

export const clientLoader = ({ params }: Route.LoaderArgs) =>
  loadPost(params.id);

export default function Component({ loaderData }: Route.ComponentProps) {
  const { post } = loaderData;
  return (
    <div>
      <p>This is the edit page for {post.id}</p>
      <div>
        <Link to={`/posts/${post.id}`}>Back to post</Link>
      </div>
    </div>
  );
}
