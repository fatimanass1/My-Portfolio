/** Section anchors shown in the navbar & mobile menu (order matters). */
export const navLinks = ["work", "about", "services", "journey", "guestbook", "contact"] as const;

export type NavLinkId = (typeof navLinks)[number];
