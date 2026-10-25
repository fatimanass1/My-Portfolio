import { FileText } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/cn";
import { OpenCvButton } from "@/shared/components/open-cv-button";
import { navLinks, type NavLinkId } from "../data/nav-links";
import { MenuButton, MobileMenu } from "./mobile-menu";
import { LanguageToggle, SoundToggle, ThemeToggle } from "./toggles";
import s from "./navigation.module.css";

export async function Header() {
  const [t, common] = await Promise.all([getTranslations("navigation"), getTranslations("common")]);
  const labels = Object.fromEntries(navLinks.map((id) => [id, t(`links.${id}`)])) as Record<NavLinkId, string>;

  return (
    <>
      <header className={s.header}>
        <nav aria-label={t("mainNav")} className={s.nav}>
          <a href="#top" className={cn("disp", s.logo)} dir="ltr">
            Fatima
          </a>

          <div className={s.links}>
            {navLinks.map((id) => (
              <a key={id} className={s.link} href={`#${id}`}>
                {labels[id]}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <LanguageToggle label={t("langButton")} aria={t("langAria")} />
            <SoundToggle aria={t("soundAria")} />
            <ThemeToggle aria={t("themeAria")} />
            <OpenCvButton className={cn(s.link, s.cv)}>
              CV
              <FileText size={15} aria-hidden />
            </OpenCvButton>
            <a href="#contact" className={cn("btn btn-primary", s.talk)}>
              {t("talk")}
            </a>
            <MenuButton label={t("menu")} />
          </div>
        </nav>
      </header>

      <MobileMenu labels={labels} menu={t("menu")} close={common("close")} talk={t("talk")} viewCv={common("viewCv")} />
    </>
  );
}
