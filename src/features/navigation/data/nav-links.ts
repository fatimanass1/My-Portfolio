/** Section anchors shown in the navbar & mobile menu (order matters). */
export const navLinks = ["about", "services", "work", "journey", "guestbook", "contact"] as const;

export type NavLinkId = (typeof navLinks)[number];
