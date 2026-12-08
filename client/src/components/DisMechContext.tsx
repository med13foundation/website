import { ArrowRight, ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";
import { RESEARCH_UPDATES_PATH } from "@shared/route-metadata";
import { med13DisMechUrl } from "@/content/autoresearch";

type Props = { id?: string; showResearchLink?: boolean; language?: "en" };

export default function DisMechContext({ id = "dismech", showResearchLink = true, language }: Props) {
  const { t } = useTranslation(undefined, { lng: language });
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-24 border-y border-[#dce9e6] bg-[#f2f8f6] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start lg:gap-14">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">{t("sciencePage.dismechLink")}</p>
          <h2 id={titleId} className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">{t("sciencePage.dismechTitle")}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground/85">{t("sciencePage.dismechBody")}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/85">{t("sciencePage.dismechProcess")}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/85">{t("sciencePage.dismechSupport")}</p>
          {showResearchLink && (
            <a href={RESEARCH_UPDATES_PATH} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              {t("sciencePage.dismechResearchLink")} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
        <ul className="space-y-4 rounded-2xl border border-primary/20 bg-background/80 p-5 sm:p-6">
          {[
            [med13DisMechUrl, "sciencePage.dismechEntryLink"],
            ["https://monarchinit.medium.com/curating-three-rare-diseases-that-share-one-molecular-machine-48ff8bbeb6ec", "sciencePage.dismechStoryLink"],
            ["https://www.anthropic.com/news/rare-disease-research-grants", "sciencePage.dismechProgramLink"],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={href} className="inline-flex items-start gap-2 text-sm font-semibold leading-relaxed text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {t(label)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
