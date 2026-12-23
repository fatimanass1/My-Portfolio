import { FileText } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { localeHome } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { OpenCvButton } from "@/shared/components/open-cv-button";
import { navLinks, type NavLinkId } from "../data/nav-links";
import { MenuButton, MobileMenu } from "./mobile-menu";
import { SectionLink } from "./section-link";
import { LanguageToggle, SoundToggle, ThemeToggle } from "./toggles";
import s from "./navigation.module.css";

/** `subpage`: the sections live on another page, so every link leads to the home page first. */
export async function Header({ subpage = false }: { subpage?: boolean }) {
  const [t, common, locale] = await Promise.all([
    getTranslations("navigation"),
    getTranslations("common"),
    getLocale(),
  ]);
  const home = subpage ? localeHome(locale) : "";
  const labels = Object.fromEntries(navLinks.map((id) => [id, t(`links.${id}`)])) as Record<NavLinkId, string>;

  return (
    <>
      <header className={s.header}>
        <nav aria-label={t("mainNav")} className={s.nav}>
          <SectionLink home={home} id="top" className={cn("disp", s.logo)} dir="ltr">
            Fatima
          </SectionLink>

          <div className={s.links}>
            {navLinks.map((id) => (
              <SectionLink key={id} home={home} id={id} className={s.link}>
                {labels[id]}
              </SectionLink>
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
            <SectionLink home={home} id="contact" className={cn("btn btn-primary", s.talk)}>
              {t("talk")}
            </SectionLink>
            <MenuButton label={t("menu")} />
          </div>
        </nav>
      </header>

      <MobileMenu
        home={home}
        labels={labels}
        menu={t("menu")}
        close={common("close")}
        talk={t("talk")}
        viewCv={common("viewCv")}
      />
    </>
  );
}
