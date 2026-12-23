import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import type { NavLinkId } from "../data/nav-links";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  /** Path of the home page, or "" when we are already on it */
  home: string;
  id: NavLinkId | "top";
};

/** Link to a section: a plain "#work" anchor on the home page (native smooth scroll), a page change elsewhere. */
export function SectionLink({ home, id, ...props }: Props) {
  if (!home) return <a {...props} href={`#${id}`} />;
  return <Link {...props} href={id === "top" ? home : `${home}#${id}`} />;
}
