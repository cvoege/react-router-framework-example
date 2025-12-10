import { Fragment, type ReactNode } from "react";
import { useMatches } from "react-router";
import { Link } from "react-router";
import { Outlet } from "react-router";

export default function Layout() {
  const matches = useMatches();
  const crumbs = matches.filter(
    (match) => (match.loaderData as { crumb?: ReactNode } | undefined)?.crumb,
  );
  return (
    <div>
      <h1>Authed Route</h1>

      <div className="flex items-center gap-2">
        <div>Breadcrumbs:</div>
        {crumbs.map((crumb, i) => {
          const content = (crumb.loaderData as { crumb?: ReactNode }).crumb;
          return (
            <Fragment key={crumb.id}>
              <Link to={crumb.pathname}>{content}</Link>
              {i !== crumbs.length - 1 && <div>/</div>}
            </Fragment>
          );
        })}
      </div>
      <Link to="/">Logout</Link>
      <hr />
      <Outlet />
    </div>
  );
}
