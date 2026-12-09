import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { NATURAL_HISTORY_STUDY_URL } from "@/lib/links";

const SIMONS_MED13_URL = "https://www.simonssearchlight.org/research/what-we-study/med13/";

const HATCHED_BG = {
  background: "repeating-linear-gradient(135deg, #2D7A89 0 2px, #cfe3e0 2px 6px)",
} as const;

const kpis = [
  { key: "enrolled", value: 15 },
  { key: "families", value: 12 },
  { key: "screener", value: 11 },
  { key: "variant", value: 9 },
  { key: "scored", value: 6 },
] as const;

const bodyPanels = [
  {
    key: "development",
    rows: [
      { key: "cognitive", yes: 5, unsure: 0, n: 6 },
      { key: "speech", yes: 6, unsure: 0, n: 7 },
      { key: "motor", yes: 5, unsure: 0, n: 6 },
      { key: "autism", yes: 6, unsure: 2, n: 11 },
    ],
  },
  {
    key: "brain",
    rows: [
      { key: "brainNerves", yes: 10, unsure: 0, n: 11 },
      { key: "lowTone", yes: 5, unsure: 5, n: 11 },
      { key: "eyes", yes: 5, unsure: 4, n: 11 },
      { key: "hearing", yes: 2, unsure: 3, n: 11 },
      { key: "seizures", yes: 1, unsure: 2, n: 6 },
    ],
  },
  {
    key: "growth",
    rows: [
      { key: "growth", yes: 5, unsure: 1, n: 11 },
      { key: "constipation", yes: 5, unsure: 2, n: 11 },
      { key: "labor", yes: 4, unsure: 1, n: 11 },
      { key: "facial", yes: 2, unsure: 3, n: 11 },
      { key: "teeth", yes: 1, unsure: 5, n: 11 },
    ],
  },
  {
    key: "other",
    rows: [
      { key: "bones", yes: 2, unsure: 5, n: 11 },
      { key: "lungs", yes: 2, unsure: 4, n: 11 },
      { key: "heart", yes: 1, unsure: 3, n: 11 },
      { key: "skin", yes: 1, unsure: 5, n: 11 },
      { key: "immune", yes: 1, unsure: 3, n: 11 },
      { key: "kidneys", yes: 1, unsure: 3, n: 11 },
      { key: "hormones", yes: 0, unsure: 5, n: 11 },
      { key: "blood", yes: 0, unsure: 4, n: 11 },
      { key: "cancer", yes: 0, unsure: 2, n: 11 },
    ],
  },
] as const;

const participationSteps = [
  { num: 1, key: "enroll", count: 15 },
  { num: 2, key: "consent", count: 14 },
  { num: 3, key: "report", count: 9 },
  { num: 4, key: "surveys", count: 11 },
  { num: 5, key: "sample", count: 3 },
  { num: 6, key: "repeat", count: 1 },
] as const;

const clinvarCategories = [
  { key: "uncertain", count: 425, width: "77.13%", color: "#b8c2c0" },
  { key: "benign", count: 83, width: "15.06%", color: "#2D7A89" },
  { key: "conflicting", count: 29, width: "5.26%", color: "#d9956f" },
  { key: "pathogenic", count: 14, width: "2.54%", color: "#7d3328" },
] as const;

const gapKeys = ["severity", "change", "detail", "genotype"] as const;
const nextStepKeys = ["1", "2", "3", "4", "5"] as const;

export default function StudyFindings() {
  const { t } = useTranslation();

  return (
    <section
      id="study-findings"
      aria-labelledby="study-findings-title"
      className="scroll-mt-24 border-t border-[#dce9e6] bg-[#f2f8f6] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="study-findings-title" className="font-heading text-3xl font-bold text-primary sm:text-4xl">
          {t("sciencePage.findingsTitle")}
        </h2>
        <p className="mt-4 text-sm font-semibold leading-relaxed text-primary">
          {t("sciencePage.studyDataSchedule")}
        </p>
        <p className="mt-5 max-w-4xl text-lg leading-relaxed text-foreground/85">
          {t("sciencePage.findingsIntro")}
        </p>

        <ul
          aria-label={t("sciencePage.nh.headlineLabel")}
          className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
        >
          {kpis.map(({ key, value }) => (
            <li key={key} className="rounded-2xl border border-[#c7ded9] bg-white p-5">
              <span className="block font-heading text-4xl font-bold leading-none tabular-nums text-primary">
                {value}
              </span>
              <span className="mt-2 block text-sm leading-snug text-foreground/80">
                {t(`sciencePage.nh.kpi.${key}`)}
              </span>
            </li>
          ))}
        </ul>

        <section aria-labelledby="nh-body-title" className="mt-16">
          <h3 id="nh-body-title" className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            {t("sciencePage.nh.bodyTitle")}
          </h3>
          <p className="mt-3 max-w-4xl text-base leading-relaxed text-foreground/80">
            {t("sciencePage.nh.bodyIntro")}
          </p>

          <ul
            aria-label={t("sciencePage.nh.legendLabel")}
            className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/80"
          >
            <li className="flex items-center gap-2">
              <span className="inline-block h-3.5 w-5 rounded-[3px] bg-[#2D7A89]" aria-hidden="true" />
              {t("sciencePage.nh.legendYes")}
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-block h-3.5 w-5 rounded-[3px]" style={HATCHED_BG} aria-hidden="true" />
              {t("sciencePage.nh.legendUnsure")}
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-block h-3.5 w-5 rounded-[3px] border border-[#dce9e6] bg-[#edf1f0]" aria-hidden="true" />
              {t("sciencePage.nh.legendNo")}
            </li>
          </ul>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {bodyPanels.map((panel) => (
              <article key={panel.key} className="rounded-2xl border border-[#c7ded9] bg-white p-6">
                <h4 className="font-heading text-lg font-bold text-primary">
                  {t(`sciencePage.nh.panels.${panel.key}`)}
                </h4>
                <ul className="mt-4 space-y-3">
                  {panel.rows.map(({ key, yes, unsure, n }) => (
                    <li key={key} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 text-sm">
                      <span className="text-foreground/90">{t(`sciencePage.nh.rows.${key}`)}</span>
                      <span className="tabular-nums text-foreground/75">
                        <strong className="font-semibold text-primary">
                          {t("sciencePage.nh.rowCount", { yes, n })}
                        </strong>
                        {unsure > 0 ? ` · ${t("sciencePage.nh.rowUnsure", { unsure })}` : ""}
                      </span>
                      <div
                        className="col-span-2 flex h-3.5 gap-[2px] overflow-hidden rounded bg-[#edf1f0]"
                        aria-hidden="true"
                      >
                        {yes > 0 && (
                          <span
                            className="block h-full rounded-l bg-[#2D7A89]"
                            style={{ width: `${((yes / n) * 100).toFixed(2)}%` }}
                          />
                        )}
                        {unsure > 0 && (
                          <span
                            className="block h-full"
                            style={{ ...HATCHED_BG, width: `${((unsure / n) * 100).toFixed(2)}%` }}
                          />
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="mt-5 max-w-4xl text-sm leading-relaxed text-foreground/75">
            {t("sciencePage.nh.bodyNote")}
          </p>
        </section>

        <section aria-labelledby="nh-steps-title" className="mt-16">
          <h3 id="nh-steps-title" className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            {t("sciencePage.nh.stepsTitle")}
          </h3>
          <p className="mt-3 max-w-4xl text-base leading-relaxed text-foreground/80">
            {t("sciencePage.nh.stepsIntro")}
          </p>

          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {participationSteps.map(({ num, key, count }) => (
              <li key={key} className="flex flex-col rounded-2xl border border-[#c7ded9] bg-white p-6">
                <span
                  className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#e9f5f3] text-sm font-bold text-primary"
                  aria-hidden="true"
                >
                  {num}
                </span>
                <h4 className="font-heading text-lg font-bold text-primary">
                  {t(`sciencePage.nh.steps.${key}.title`)}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
                  {t(`sciencePage.nh.steps.${key}.body`)}
                </p>
                <p className="mt-auto pt-4 text-sm text-foreground/80">
                  <span className="mr-1.5 font-heading text-3xl font-bold tabular-nums text-primary">
                    {count}
                  </span>
                  {t(`sciencePage.nh.steps.${key}.count`)}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-6">
            <a
              href="/for-families#natural-history"
              className="inline-flex items-center gap-1.5 rounded font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {t("sciencePage.nh.stepsAction")}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section aria-labelledby="nh-spotlight-title" className="mt-16">
          <h3 id="nh-spotlight-title" className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            {t("sciencePage.nh.spotlightTitle")}
          </h3>
          <p className="mt-3 max-w-4xl text-base leading-relaxed text-foreground/80">
            {t("sciencePage.nh.spotlightIntro")}
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#c7ded9] bg-white p-6">
              <h4 className="font-heading text-lg font-bold text-primary">
                {t("sciencePage.nh.vinelandTitle")}
              </h4>
              <p className="mt-3 text-base text-foreground/85">
                <span className="mr-2 font-heading text-3xl font-bold tabular-nums text-primary">
                  {t("sciencePage.nh.statOf", { count: 5, n: 6 })}
                </span>
                {t("sciencePage.nh.vinelandStat")}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                {t("sciencePage.nh.vinelandBody")}
              </p>
            </article>

            <article className="rounded-2xl border border-[#c7ded9] bg-white p-6">
              <h4 className="font-heading text-lg font-bold text-primary">
                {t("sciencePage.nh.sleepTitle")}
              </h4>
              <p className="mt-3 text-base text-foreground/85">
                <span className="mr-2 font-heading text-3xl font-bold tabular-nums text-primary">
                  {t("sciencePage.nh.statOf", { count: 2, n: 2 })}
                </span>
                {t("sciencePage.nh.sleepStat")}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                {t("sciencePage.nh.sleepBody")}
              </p>
              <div className="mt-5 rounded-xl border border-[#f0d9cf] bg-[#fdf6f2] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-warm">
                  {t("sciencePage.nh.doTitle")}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground/90">
                  {t("sciencePage.nh.sleepDo")}
                </p>
                <p className="mt-1 text-sm text-foreground/75">
                  {t("sciencePage.nh.sleepContext")}
                </p>
              </div>
            </article>
          </div>

          <article className="mt-6 rounded-2xl border border-[#c7ded9] bg-white p-6">
            <h4 className="font-heading text-lg font-bold text-primary">
              {t("sciencePage.nh.seizuresTitle")}
            </h4>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-foreground/80">
              {t("sciencePage.nh.seizuresBody")}
            </p>
            <div className="mt-5 rounded-xl border border-[#f0d9cf] bg-[#fdf6f2] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-warm">
                {t("sciencePage.nh.doTitle")}
              </p>
              <p className="mt-1 text-sm font-medium text-foreground/90">
                {t("sciencePage.nh.seizuresDo")}
              </p>
            </div>
          </article>
        </section>

        <section aria-labelledby="nh-variants-title" className="mt-16">
          <h3 id="nh-variants-title" className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            {t("sciencePage.nh.variantsTitle")}
          </h3>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#c7ded9] bg-white p-6">
              <h4 className="font-heading text-lg font-bold text-primary">
                {t("sciencePage.nh.curatedTitle")}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                {t("sciencePage.nh.curatedBody")}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-foreground/85">
                <li className="flex items-baseline gap-3">
                  <span className="font-heading text-3xl font-bold tabular-nums text-primary">4</span>
                  <span>{t("sciencePage.nh.classes.truncating")}</span>
                </li>
                <li className="flex items-baseline gap-3">
                  <span className="font-heading text-3xl font-bold tabular-nums text-primary">5</span>
                  <span>{t("sciencePage.nh.classes.missense")}</span>
                </li>
              </ul>
            </article>

            <article className="rounded-2xl border border-[#c7ded9] bg-white p-6">
              <h4 className="font-heading text-lg font-bold text-primary">
                {t("sciencePage.nh.clinvarTitle")}
              </h4>
              <div
                className="mt-4 flex h-6 gap-[2px] overflow-hidden rounded"
                aria-hidden="true"
              >
                {clinvarCategories.map(({ key, width, color }) => (
                  <span
                    key={key}
                    className="block h-full min-w-[4px]"
                    style={{ width, backgroundColor: color }}
                  />
                ))}
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-foreground/85">
                {clinvarCategories.map(({ key, count, color }) => (
                  <li key={key} className="flex items-center gap-2">
                    <span
                      className="inline-block h-3 w-3 shrink-0 rounded-[2px]"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    <span>{t(`sciencePage.nh.clinvarCats.${key}`)}</span>
                    <strong className="ml-auto font-semibold tabular-nums text-primary">{count}</strong>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-foreground/75">
                {t("sciencePage.nh.clinvarNote")}
              </p>
            </article>
          </div>

          <div className="mt-5 rounded-xl border border-[#f0d9cf] bg-[#fdf6f2] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-warm">
              {t("sciencePage.nh.doTitle")}
            </p>
            <p className="mt-1 text-sm font-medium text-foreground/90">
              {t("sciencePage.nh.variantsDo")}
            </p>
          </div>
        </section>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <section aria-labelledby="nh-gaps-title" className="rounded-2xl border border-[#c7ded9] bg-white p-6">
            <h3 id="nh-gaps-title" className="font-heading text-2xl font-bold text-primary">
              {t("sciencePage.nh.gapsTitle")}
            </h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-foreground/80">
              {gapKeys.map((key) => (
                <li key={key}>
                  <strong className="font-semibold text-primary">
                    {t(`sciencePage.nh.gaps.${key}.title`)}
                  </strong>{" "}
                  {t(`sciencePage.nh.gaps.${key}.body`)}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="nh-next-title" className="rounded-2xl border border-[#c7ded9] bg-white p-6">
            <h3 id="nh-next-title" className="font-heading text-2xl font-bold text-primary">
              {t("sciencePage.nh.nextTitle")}
            </h3>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-foreground/80">
              {nextStepKeys.map((key) => (
                <li key={key}>{t(`sciencePage.nh.next.${key}`)}</li>
              ))}
            </ol>
          </section>
        </div>

        <p className="mt-8 max-w-4xl border-l-2 border-warm pl-5 text-sm leading-relaxed text-foreground/75">
          {t("sciencePage.findingsLimitations")}
        </p>

        <section
          aria-labelledby="nh-about-title"
          className="mt-12 rounded-2xl border border-[#c7ded9] bg-white p-6 sm:p-8"
        >
          <h3 id="nh-about-title" className="font-heading text-2xl font-bold text-primary">
            {t("sciencePage.nh.aboutTitle")}
          </h3>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/80">
            {t("sciencePage.nh.aboutBody")}
          </p>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-foreground/80">
            {t("sciencePage.nh.aboutPublished")}
          </p>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-foreground/80">
            {t("sciencePage.nh.aboutSimons")}{" "}
            <a
              href={SIMONS_MED13_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {t("sciencePage.nh.simonsAction")}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </p>

          <h4 className="mt-6 font-heading text-lg font-bold text-primary">
            {t("sciencePage.nh.measuresTitle")}
          </h4>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-foreground/80">
            {t("sciencePage.nh.measures")}
          </p>

          <p className="mt-6 max-w-4xl text-sm font-medium leading-relaxed text-foreground/90">
            {t("sciencePage.nh.careNote")}{" "}
            {t("sciencePage.nh.questions")}{" "}
            <a
              href="mailto:research@med13.org"
              className="rounded font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              research@med13.org
            </a>
          </p>

          <div className="mt-5 flex flex-wrap gap-5">
            <a
              href="/for-families#natural-history"
              className="inline-flex items-center gap-1.5 rounded font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {t("sciencePage.enrollAction")}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={NATURAL_HISTORY_STUDY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {t("sciencePage.matrixAction")}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/75">
            {t("sciencePage.enrollNote")}
          </p>
        </section>
      </div>
    </section>
  );
}
