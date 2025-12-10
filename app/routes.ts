import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/Home.tsx"),
  layout("routes/auth/layout.tsx", [
    route("posts", "routes/auth/posts/PostsList.tsx", [
      route(":id", "routes/auth/posts/Post.tsx"),
    ]),
    route("posts/:id/edit", "routes/auth/posts/EditPost.tsx"),
  ]),
] satisfies RouteConfig;
