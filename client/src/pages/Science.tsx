import { useEffect, useState } from "react";
import { Redirect } from "wouter";
import { useTranslation } from "react-i18next";
import { ArrowDown, ArrowRight, BookOpen, Microscope } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { scienceMenu } from "@/content/science";
import { MED13_BASICS_PATH, NATURAL_HISTORY_PATH, RESEARCH_UPDATES_PATH } from "@shared/route-metadata";

export default function Science() {
  const { t } = useTranslation();
  const [hash, setHash] = useState(() => window.location.hash);
  const legacy = hash === "#dismech" ? RESEARCH_UPDATES_PATH
    : hash === "#study-findings" ? NATURAL_HISTORY_PATH + hash
    : ["#what-is-med13-syndrome", "#med13-facts", "#med13-explainer-video", "#symposium-recordings"].includes(hash)
      ? MED13_BASICS_PATH + hash : null;

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;

    document.title = t("sciencePage.metaTitle");
    if (description) description.content = t("sciencePage.metaDescription");

    const scrollToHash = () => {
      setHash(window.location.hash);
      const id = window.location.hash.slice(1);
      if (!id) return;
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "smooth" });
      });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) description.content = previousDescription;
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, [t]);

  if (legacy) return <Redirect to={legacy} replace />;

  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      <Navigation />
      <main>
        <section
          className="relative isolate overflow-hidden bg-[#e9f5f3] px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8"
          aria-labelledby="science-title"
        >
          <div className="pointer-events-none absolute -right-28 -top-32 -z-10 h-96 w-96 rounded-full bg-[#edab98]/25 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-40 left-[12%] -z-10 h-80 w-80 rounded-full bg-[#a9d6ce]/45 blur-3xl" aria-hidden="true" />
          <div className="mx-auto max-w-7xl">
            <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
              <div className="max-w-4xl">
                <p className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-warm">
                  <Microscope className="h-4 w-4" aria-hidden="true" />
                  {t("sciencePage.eyebrow")}
                </p>
                <h1 id="science-title" className="font-heading text-4xl font-bold leading-[1.08] text-primary sm:text-6xl">
                  {t("sciencePage.hubTitle")}
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-relaxed text-foreground/80 sm:text-xl">
                  {t("sciencePage.hubIntro")}
                </p>
              </div>
              <div className="hidden justify-self-end lg:block" aria-hidden="true">
                <div className="flex h-52 w-52 items-center justify-center rounded-full border border-primary/20 bg-background/50">
                  <div className="flex h-36 w-36 items-center justify-center rounded-full border border-primary/20 bg-background/70 text-primary shadow-[0_18px_55px_-30px_rgba(37,93,93,0.45)]">
                    <BookOpen className="h-14 w-14" strokeWidth={1.35} />
                  </div>
                </div>
              </div>
            </div>
            <nav aria-label={t("sciencePage.sectionNavLabel")} className="mt-10 flex flex-wrap gap-3">
              {scienceMenu.map(({ id, labelKey }) => (
                <a key={id} href={`#${id}`} className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  {t(labelKey)}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section id="research-projects" aria-labelledby="research-projects-title" className="scroll-mt-24 border-b border-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 id="research-projects-title" className="font-heading text-3xl font-bold text-primary sm:text-4xl">{t("sciencePage.projectsTitle")}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-foreground/80">{t("sciencePage.projectsIntro")}</p>
            <ul className="mt-7 grid gap-4 md:grid-cols-3">
              {[
                { key: "dismech", href: RESEARCH_UPDATES_PATH },
                { key: "history", href: NATURAL_HISTORY_PATH },
                { key: "cellWorks", href: null },
              ].map(({ key, href }) => (
                <li key={key} className="flex flex-col rounded-2xl border border-primary/20 bg-background p-5 sm:p-6">
                  <p className="text-xs font-semibold text-primary">{t(`sciencePage.projects.${key}.status`)}</p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-primary">{t(`sciencePage.projects.${key}.title`)}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-foreground/80">{t(`sciencePage.projects.${key}.description`)}</p>
                  {href && (
                    <a href={href} className="mt-4 inline-flex items-center gap-2 self-start rounded-sm text-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                      {t(`sciencePage.projects.${key}.link`)} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="learn-about-med13" className="scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="med13-card-title">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 rounded-2xl border border-primary/20 bg-[#f2f8f6] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 id="med13-card-title" className="font-heading text-2xl font-bold text-primary">{t("home.syndromeVideoTitle")}</h2>
              <p className="mt-2 max-w-xl leading-relaxed text-foreground/80">{t("sciencePage.basicsCardDescription")}</p>
            </div>
            <a href={MED13_BASICS_PATH} className="inline-flex shrink-0 items-center gap-2 rounded-sm text-sm font-semibold text-primary underline underline-offset-4">
              {t("sciencePage.learnLink")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
