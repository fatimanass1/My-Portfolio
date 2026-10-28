import { About } from "@/features/about";
import { Contact } from "@/features/contact";
import { CvViewerRoot } from "@/features/cv-viewer";
import { ClientEffects, ScrollProgress } from "@/features/effects";
import { Guestbook } from "@/features/guestbook";
import { Hero, HeroMarquee } from "@/features/hero";
import { Highlights } from "@/features/highlights";
import { Journey } from "@/features/journey";
import { Header } from "@/features/navigation";
import { Philosophy } from "@/features/philosophy";
import { QuickContact } from "@/features/quick-contact";
import { SecretHint, SecretRoomRoot } from "@/features/secret-room";
import { Services } from "@/features/services";
import { Splash } from "@/features/splash";
import { Stack } from "@/features/stack";
import { CaseStudyRoot, Work } from "@/features/work";

/**
 * The page only COMPOSES features — no logic lives here.
 * Each feature is self-contained in src/features/<name>.
 */
export default function HomePage() {
  return (
    <>
      <Splash />
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <QuickContact />
      <Header />

      <main>
        <Hero />
        <HeroMarquee />
        <About />
        <Services />
        <Highlights />
        <Work />
        <Philosophy />
        <Journey />
        <Stack />
        <Guestbook />
        <Contact />
      </main>

      {/* Overlays (loaded on demand) */}
      <CaseStudyRoot />
      <SecretHint />
      <SecretRoomRoot />
      <CvViewerRoot />
      <ClientEffects />
    </>
  );
}
