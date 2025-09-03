import { Link } from 'react-router-dom';
import type { PropsWithChildren } from 'react';

type MainLinkProps = PropsWithChildren<{
  to: string; // the input you want to pass (e.g., "Git")
}>;

export function MainLink({ to, children }: MainLinkProps) {
  return (
    <Link
      to={`/page/${encodeURIComponent(to)}`}
      className="main-link"
      aria-label={`Open ${to} page`}
    >
      {children}
    </Link>
  );
}