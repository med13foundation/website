import { useEffect } from "react";
import { BookOpen, Microscope } from "lucide-react";
import { useTranslation } from "react-i18next";
import { absoluteUrl, RESEARCH_UPDATES_PATH } from "@shared/route-metadata";
import DisMechContext from "@/components/DisMechContext";
import DisMechDecemberReport from "@/components/DisMechDecemberReport";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { autoresearchQuestions, autoresearchReviewedOn } from "@/content/autoresearch";

const statusStyles = {
  observed: "bg-primary/10 text-primary",
  lab: "bg-primary/10 text-primary",
  open: "bg-[#fcf3e5] text-[#735128]",
  notFound: "bg-muted text-foreground/80",
};

export default function Autoresearch() {
  const { t, i18n } = useTranslation(undefined, { keyPrefix: "autoresearchPage" });
  const reviewedDate = new Intl.DateTimeFormat(i18n.resolvedLanguage, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(autoresearchReviewedOn));

  // Only scroll on entry or an explicit fragment change, not when translating
  // the page while a family is reading the open report.
  useEffect(() => {
    const followAnchor = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
      target?.scrollIntoView({ block: "start" });
    };
    if (window.location.hash) followAnchor();
    else window.scrollTo({ top: 0, behavior: "instant" });
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.href;

    document.title = t("metaTitle");
    if (description) description.content = t("metaDescription");
    if (canonical) canonical.href = absoluteUrl(RESEARCH_UPDATES_PATH);

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) description.content = previousDescription;
      if (canonical && previousCanonical !== undefined) canonical.href = previousCanonical;
    };
  }, [t]);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      <Navigation />
      <main>
        <section
          aria-labelledby="autoresearch-title"
          className="border-b border-[#dce9e6] bg-[#e9f5f3] px-4 py-10 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="mx-auto max-w-5xl">
            <div>
              <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                <Microscope className="h-4 w-4" aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h1 id="autoresearch-title" className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
                {t("title")}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl">{t("intro")}</p>
            </div>
          </div>
        </section>

        <DisMechContext id="research-context" showResearchLink={false} />
        <DisMechDecemberReport />

        <section aria-labelledby="autoresearch-questions" className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 id="autoresearch-questions" className="font-heading text-3xl font-bold text-primary sm:text-4xl">
              {t("questionsTitle")}
            </h2>
            <p className="mt-3 text-sm text-foreground/75">
              {t("lastReviewed")} <time dateTime={autoresearchReviewedOn}>{reviewedDate}</time>
            </p>
            <ul role="list" className="mt-6 divide-y divide-border rounded-2xl border border-border">
              {autoresearchQuestions.map(({ id, status, sources }) => (
                <li key={id} className="px-4 py-5 sm:px-6 sm:py-6">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <h3 className="font-heading text-xl font-bold text-primary">{t(`questions.${id}.question`)}</h3>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}>
                      {t(`status.${status}`)}
                    </span>
                  </div>
                  <p className="mt-2 max-w-3xl text-base leading-relaxed text-foreground/85">{t(`questions.${id}.answer`)}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {sources.map(({ id: sourceId, href }) => (
                      <a
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-current"
                        href={href}
                        key={href}
                      >
                        <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {t(`questions.${id}.sources.${sourceId}`)}
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
