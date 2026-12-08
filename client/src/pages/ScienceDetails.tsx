import { useEffect, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import QuickFacts from "@/components/QuickFacts";
import SyndromeVideo from "@/components/SyndromeVideo";
import SymposiumPlaylist from "@/components/SymposiumPlaylist";
import StudyFindings from "@/components/StudyFindings";
import { scienceLearningLinks } from "@/content/science";

function ScienceDetail({ kind, children }: { kind: "basics" | "history"; children: ReactNode }) {
  const { t } = useTranslation();
  useEffect(() => {
    const previous = document.title;
    document.title = t(`sciencePage.${kind}MetaTitle`);
    if (/^#[a-z0-9-]+$/i.test(window.location.hash)) {
      requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView());
    }
    return () => { document.title = previous; };
  }, [kind, t]);
  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      <Navigation />
      <main>
        <nav aria-label={t("nav.science")} className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <a href="/science#research-projects" className="text-sm font-semibold text-primary underline underline-offset-4">{t("sciencePage.backToScience")}</a>
        </nav>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function NaturalHistoryStudy() {
  const { t } = useTranslation();
  return (
    <ScienceDetail kind="history">
      <h1 className="mx-auto max-w-7xl px-4 py-8 font-heading text-4xl font-bold text-primary sm:px-6 lg:px-8">{t("sciencePage.projects.history.title")}</h1>
      <StudyFindings />
    </ScienceDetail>
  );
}

export function Med13Basics() {
  const { t } = useTranslation();
  return (
    <ScienceDetail kind="basics">
      <section id="what-is-med13-syndrome" aria-labelledby="med13-basics-title" className="scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 id="med13-basics-title" className="font-heading text-3xl font-bold text-primary sm:text-4xl">{t("home.syndromeVideoTitle")}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/80">{t("syndromePage.intro")}</p>
          <nav aria-label={t("sciencePage.learnLink")} className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {scienceLearningLinks.map(({ id, labelKey }) => (
              <a key={id} href={`#${id}`} className="rounded-sm py-1 text-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{t(labelKey)}</a>
            ))}
          </nav>
        </div>
      </section>

      <div id="med13-facts" className="scroll-mt-24">
        <QuickFacts />
      </div>

      <aside className="px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#c7ded9] bg-[#f2f8f6] px-6 py-6 sm:px-8 sm:py-7">
          <p className="mb-4 text-sm leading-relaxed text-foreground/75 sm:text-base">
            {t("syndromePage.populationNote")}
          </p>
          <p className="border-l-2 border-[#bd7968] pl-4 text-sm leading-relaxed text-foreground/75 sm:text-base">
            {t("syndromePage.disclaimer")}
          </p>
        </div>
      </aside>

      <div id="med13-explainer-video" className="scroll-mt-24 border-y border-[#dce9e6] bg-[#fbf8f1]">
        <SyndromeVideo />
      </div>

      <div className="border-t border-[#dce9e6]">
        <SymposiumPlaylist />
      </div>
    </ScienceDetail>
  );
}
