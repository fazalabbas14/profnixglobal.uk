'use client';

import NextLink from 'next/link';
import {
  usePathname,
  useParams as useNextParams,
  useSearchParams as useNextSearchParams
} from 'next/navigation';

/** Small compatibility layer so the existing UI can move from React Router to App Router. */
export function Link({ to, href, ...props }) {
  return <NextLink href={href ?? to ?? '/'} {...props} />;
}

export function NavLink({ to, end = false, className, children, ...props }) {
  const pathname = usePathname() || '/';
  const active = end
    ? pathname === to
    : pathname === to || (to !== '/' && pathname.startsWith(`${to}/`));
  const resolvedClassName = typeof className === 'function'
    ? className({ isActive: active, isPending: false })
    : className;

  return (
    <NextLink href={to} className={resolvedClassName} aria-current={active ? 'page' : undefined} {...props}>
      {children}
    </NextLink>
  );
}

export function useLocation() {
  const pathname = usePathname() || '/';
  // Current consumers only need pathname for active navigation. Avoid a root-level
  // useSearchParams call, which would force the whole application behind Suspense.
  return { pathname, search: '', hash: '' };
}

export function useParams() {
  return useNextParams();
}

export function useSearchParams() {
  const params = useNextSearchParams();
  return [new URLSearchParams(params?.toString() ?? ''), () => {}];
}
