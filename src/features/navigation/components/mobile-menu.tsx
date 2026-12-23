"use client";

import { Menu, X } from "lucide-react";
import { useCallback, useRef } from "react";
import { OpenCvButton } from "@/shared/components/open-cv-button";
import { useOverlay } from "@/shared/hooks/use-overlay";
import { useUi } from "@/shared/stores/ui-store";
import { navLinks, type NavLinkId } from "../data/nav-links";
import s from "./navigation.module.css";
import { SectionLink } from "./section-link";

type Props = {
  home: string;
  labels: Record<NavLinkId, string>;
  menu: string;
  close: string;
  talk: string;
  viewCv: string;
};

export function MenuButton({ label }: { label: string }) {
  const open = useUi((st) => st.menuOpen);
  const setMenu = useUi((st) => st.setMenu);
  return (
    <button
      type="button"
      className={`icon-btn ${s.menuBtn}`}
      aria-label={label}
      aria-expanded={open}
      onClick={() => setMenu(true)}
    >
      <Menu size={20} aria-hidden />
    </button>
  );
}

export function MobileMenu({ home, labels, menu, close, talk, viewCv }: Props) {
  const open = useUi((st) => st.menuOpen);
  const setMenu = useUi((st) => st.setMenu);
  const onClose = useCallback(() => setMenu(false), [setMenu]);
  const dialog = useRef<HTMLDivElement>(null);
  useOverlay(open, onClose, dialog);

  if (!open) return null;

  return (
    <div
      ref={dialog}
      tabIndex={-1}
      className={`${s.menu} outline-none`}
      role="dialog"
      aria-modal="true"
      aria-label={menu}
    >
      <div className={s.menuTop}>
        <span className={`disp ${s.logo}`} dir="ltr">
          Fatima
        </span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label={close}>
          <X size={18} aria-hidden />
        </button>
      </div>
      <nav className={s.menuLinks} aria-label={menu}>
        {navLinks.map((id, i) => (
          <SectionLink
            key={id}
            home={home}
            id={id}
            className={`disp ${s.menuLink}`}
            onClick={onClose}
            style={{ animationDelay: `${0.2 + i * 0.05}s` }}
          >
            <span className="mono">0{i + 1}</span>
            {labels[id]}
          </SectionLink>
        ))}
      </nav>
      <div className={s.menuActions}>
        <SectionLink home={home} id="contact" className="btn btn-primary" onClick={onClose}>
          {talk}
        </SectionLink>
        <OpenCvButton className="btn btn-cv">{viewCv}</OpenCvButton>
      </div>
    </div>
  );
}
