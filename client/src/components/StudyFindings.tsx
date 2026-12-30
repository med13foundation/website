import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { NATURAL_HISTORY_STUDY_URL } from "@/lib/links";

const SIMONS_MED13_URL = "https://www.simonssearchlight.org/research/what-we-study/med13/";

const LINK_CLASS =
  "inline-flex items-center gap-1 rounded font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
const CARD_CLASS = "rounded-2xl border border-[#c7ded9] bg-white p-6";

const HATCHED_BG = {
  background: "repeating-linear-gradient(135deg, #2D7A89 0 2px, #ffffff 2px 7px)",
} as const;

const growth = [
  { key: "may", value: 5 },
  { key: "august", value: 9 },
  { key: "november", value: 13 },
  { key: "december", value: 17 },
] as const;

const kpis = [
  { key: "families", value: 14 },
  { key: "screener", value: 12 },
  { key: "surveys", value: 168 },
  { key: "reports", value: 11 },
] as const;

/** Ranges, never exact counts: with 12 caregivers an exact count could reveal one family's answer. */
const CAREGIVERS = 12;
const bands = [
  { key: "most", low: 10, high: 12 },
  { key: "half", low: 5, high: 7 },
  { key: "fewer", low: 0, high: 4 },
] as const;

const SURVEYS_DONE = 168;
const SURVEYS_ASSIGNED = 410;

const clinvarCategories = [
  { key: "uncertain", count: 425, width: "77.13%", color: "#b8c2c0" },
  { key: "benign", count: 83, width: "15.06%", color: "#2D7A89" },
  { key: "conflicting", count: 29, width: "5.26%", color: "#d9956f" },
  { key: "pathogenic", count: 14, width: "2.54%", color: "#7d3328" },
] as const;

export default function StudyFindings() {
  const { t } = useTranslation();

  return (
    <section
      id="study-findings"
      aria-labelledby="study-findings-title"
      className="scroll-mt-24 border-t border-[#dce9e6] bg-[#f2f8f6] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 id="study-findings-title" className="font-heading text-3xl font-bold text-primary sm:text-4xl">
              {t("sciencePage.findingsTitle")}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground/85">{t("sciencePage.findingsIntro")}</p>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-primary">
              {t("sciencePage.studyDataSchedule")}
            </p>
          </div>

          <ul aria-label={t("sciencePage.nh.growthLabel")} className={`${CARD_CLASS} grid grid-cols-4 items-end gap-3`}>
            {growth.map(({ key, value }) => (
              <li key={key} className="flex flex-col items-center text-center">
                <span className="grid grid-cols-2 gap-1.5" aria-hidden="true">
                  {Array.from({ length: value }, (_, i) => (
                    <span
                      key={i}
                      className={`h-4 w-4 rounded-full sm:h-5 sm:w-5 ${key === "december" ? "bg-[#d9956f]" : "bg-[#2D7A89]"} ${
                        i === 0 && value % 2 === 1 ? "col-span-2 justify-self-center" : ""
                      }`}
                    />
                  ))}
                </span>
                <span className="mt-3 font-heading text-3xl font-bold leading-none tabular-nums text-primary">{value}</span>
                <span className="mt-1 text-xs text-foreground/80 sm:text-sm">{t(`sciencePage.nh.months.${key}`)}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul aria-label={t("sciencePage.nh.headlineLabel")} className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map(({ key, value }) => (
            <li key={key} className="rounded-2xl border border-[#c7ded9] bg-white p-5">
              <span className="block font-heading text-4xl font-bold leading-none tabular-nums text-primary">{value}</span>
              <span className="mt-2 block text-sm leading-snug text-foreground/80">{t(`sciencePage.nh.kpi.${key}`)}</span>
            </li>
          ))}
        </ul>

        <section aria-labelledby="nh-body-title" className="mt-16">
          <h3 id="nh-body-title" className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            {t("sciencePage.nh.bodyTitle")}
          </h3>
          <p className="mt-3 max-w-4xl text-base leading-relaxed text-foreground/80">{t("sciencePage.nh.bodyIntro")}</p>

          <ul className={`${CARD_CLASS} mt-6 divide-y divide-[#dce9e6] py-0`}>
            {bands.map(({ key, low, high }) => (
              <li key={key} className="grid gap-3 py-6 md:grid-cols-2 md:items-center md:gap-8">
                <div>
                  <h4 className="font-heading text-lg font-bold text-primary">{t(`sciencePage.nh.bands.${key}.title`)}</h4>
                  <p className="mt-1 text-base text-foreground/85">{t(`sciencePage.nh.bands.${key}.areas`)}</p>
                </div>
                <div>
                  <div className="grid grid-cols-12 gap-1" aria-hidden="true">
                    {Array.from({ length: CAREGIVERS }, (_, i) => (
                      <span
                        key={i}
                        className={`h-6 rounded border ${i < high ? "border-[#2D7A89]" : "border-[#c7ded9]"} ${i < low ? "bg-[#2D7A89]" : ""}`}
                        style={i >= low && i < high ? HATCHED_BG : undefined}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-foreground/80">{t(`sciencePage.nh.bands.${key}.range`)}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/75">{t("sciencePage.nh.bandKey")}</p>
          <p className="mt-3 max-w-4xl text-base leading-relaxed text-foreground/80">{t("sciencePage.nh.unsureNote")}</p>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-foreground/75">{t("sciencePage.nh.bodyNote")}</p>
        </section>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <section aria-labelledby="nh-progress-title" className={CARD_CLASS}>
            <h3 id="nh-progress-title" className="font-heading text-2xl font-bold text-primary">
              {t("sciencePage.nh.progressTitle")}
            </h3>
            <div className="mt-5 h-6 overflow-hidden rounded bg-[#dce9e6]" aria-hidden="true">
              <span
                className="block h-full bg-[#2D7A89]"
                style={{ width: `${((SURVEYS_DONE / SURVEYS_ASSIGNED) * 100).toFixed(1)}%` }}
              />
            </div>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">{t("sciencePage.nh.progressBody")}</p>
          </section>

          <section aria-labelledby="nh-gaps-title" className={CARD_CLASS}>
            <h3 id="nh-gaps-title" className="font-heading text-2xl font-bold text-primary">
              {t("sciencePage.nh.gapsTitle")}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">{t("sciencePage.nh.gapsSmall")}</p>
            <p className="mt-3 text-base leading-relaxed text-foreground/80">{t("sciencePage.nh.gapsChange")}</p>
          </section>
        </div>

        <section aria-labelledby="nh-help-title" className="mt-16">
          <h3 id="nh-help-title" className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            {t("sciencePage.nh.helpTitle")}
          </h3>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {(["surveys", "report", "join"] as const).map((key) => (
              <article key={key} className="flex flex-col rounded-2xl border border-[#f0d9cf] bg-[#fdf6f2] p-6">
                <h4 className="font-heading text-lg font-bold text-primary">{t(`sciencePage.nh.help.${key}.title`)}</h4>
                <p className="mt-3 text-base leading-relaxed text-foreground/85">{t(`sciencePage.nh.help.${key}.body`)}</p>
                {key === "join" && (
                  <p className="mt-auto pt-4">
                    <a href={NATURAL_HISTORY_STUDY_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                      {t("sciencePage.matrixAction")}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </p>
                )}
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-4xl text-base leading-relaxed text-foreground/85">
            {t("sciencePage.nh.helpContact")}{" "}
            <a href="mailto:research@med13.org" className={LINK_CLASS}>research@med13.org</a>
          </p>
        </section>

        <section aria-labelledby="nh-variants-title" className={`${CARD_CLASS} mt-16`}>
          <h3 id="nh-variants-title" className="font-heading text-xl font-bold text-primary">
            {t("sciencePage.nh.clinvarTitle")}
          </h3>
          <div className="mt-4 flex h-6 gap-[2px] overflow-hidden rounded" aria-hidden="true">
            {clinvarCategories.map(({ key, width, color }) => (
              <span key={key} className="block h-full min-w-[4px]" style={{ width, backgroundColor: color }} />
            ))}
          </div>
          <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-sm text-foreground/85 sm:grid-cols-2">
            {clinvarCategories.map(({ key, count, color }) => (
              <li key={key} className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 shrink-0 rounded-[2px]" style={{ backgroundColor: color }} aria-hidden="true" />
                <span>{t(`sciencePage.nh.clinvarCats.${key}`)}</span>
                <strong className="ml-auto font-semibold tabular-nums text-primary">{count}</strong>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/75">{t("sciencePage.nh.clinvarNote")}</p>
        </section>

        <section aria-labelledby="nh-about-title" className={`${CARD_CLASS} mt-6 sm:p-8`}>
          <h3 id="nh-about-title" className="font-heading text-2xl font-bold text-primary">{t("sciencePage.nh.aboutTitle")}</h3>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/80">{t("sciencePage.nh.aboutBody")}</p>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-foreground/80">{t("sciencePage.nh.aboutPublished")}</p>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-foreground/80">
            {t("sciencePage.nh.aboutSimons")}{" "}
            <a href={SIMONS_MED13_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
              {t("sciencePage.nh.simonsAction")}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </p>
          <p className="mt-5 max-w-4xl text-sm font-medium leading-relaxed text-foreground/90">{t("sciencePage.nh.careNote")}</p>
        </section>
      </div>
    </section>
  );
}
