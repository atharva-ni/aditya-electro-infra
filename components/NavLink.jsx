"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * A nav link that also returns you to the top when you are already on that page.
 *
 * Next only scrolls on a route change, so clicking "Home" in the footer of the
 * home page did nothing at all - the reader was left at the foot of the page
 * with no feedback that the click registered. Same-route clicks now jump to the
 * top, which is what the link appears to promise.
 */
export default function NavLink({ href, onClick, children, ...rest }) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      onClick={(e) => {
        if (pathname === href) window.scrollTo({ top: 0 });
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
