import { useSearchParams } from "react-router";
import { loadPosts } from "../../../api";
import { Link } from "react-router";
import { Outlet } from "react-router";
import type { Route } from "./+types/PostsList";

export const clientLoader = ({ request }: Route.LoaderArgs) => {
  const limitStr = new URL(request.url).searchParams.get("limit");
  return loadPosts({ limit: limitStr ? parseInt(limitStr, 10) : undefined });
};

export default function Component({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q");
  const limit = searchParams.get("limit");
  return (
    <div>
      <h2>Posts</h2>
      {posts.map((post) => (
        <div key={post.id}>
          <Link to={`/posts/${post.id}`}>{post.name}</Link>
        </div>
      ))}

      <hr />

      <div>Loader Query Param Value: {limit}</div>
      <div>
        <Link to={{ pathname: "/posts", search: "?limit=2" }}>
          Limit to 2 Posts
        </Link>
      </div>
      <div>
        <Link to={{ pathname: "/posts", search: "" }}>No Limit</Link>
      </div>

      <hr />

      <div>Non-Loader Query Param Value: {q}</div>
      <div>
        <Link
          to={{
            pathname: "/posts",
            search: "?q=q1",
          }}
        >
          q1
        </Link>
      </div>
      <div>
        <Link
          to={{
            pathname: "/posts",
            search: "?q=q2",
          }}
        >
          q2
        </Link>
      </div>
      <hr />

      <Outlet />
    </div>
  );
}
