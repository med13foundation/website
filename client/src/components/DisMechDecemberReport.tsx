import { ChevronDown, ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { decemberReport, med13DisMechUrl } from "@/content/autoresearch";

const { groups, highlights, asOf } = decemberReport;
const total = Object.values(groups).reduce((sum, group) => sum + group.length, 0);
const linkStyle = "rounded-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function DisMechDecemberReport() {
  const { t, i18n } = useTranslation(undefined, { keyPrefix: "autoresearchPage.decemberReport" });
  const date = new Intl.DateTimeFormat(i18n.resolvedLanguage, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(asOf));

  return (
    <section id="dismech-december-2026" aria-labelledby="december-report-title"
      className="scroll-mt-20 px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <Card className="mx-auto max-w-5xl p-5 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-warm">
          {t("tag")} · <time dateTime={asOf}>{date}</time>
        </p>
        <h2 id="december-report-title" className="mt-3 font-heading text-3xl font-bold text-primary sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{t("intro")}</p>
        <p className="mt-3 max-w-3xl leading-relaxed text-foreground/85">
          {t("scope", {
            total,
            med13: groups.med13.length,
            related: groups.related.length,
            technical: groups.technical.length,
          })}
        </p>

        <details id="dismech-december-2026-full" className="group/report mt-4 scroll-mt-24">
          <summary className="flex w-fit cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
            <span className="group-open/report:hidden">{t("open")}</span>
            <span className="hidden group-open/report:inline">{t("close")}</span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0 group-open/report:rotate-180" />
          </summary>
          <article aria-labelledby="report-highlights" className="mt-6 border-t border-border pt-6">
            <h3 id="report-highlights" className="font-heading text-2xl font-bold text-primary">{t("report")}</h3>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 sm:gap-8">
              {highlights.map(({ id, studies }) => (
                <section key={id}>
                  <h4 className="font-heading text-xl font-bold text-primary">{t(`highlights.${id}.title`)}</h4>
                  <p className="mt-2 leading-relaxed text-foreground/85">{t(`highlights.${id}.body`)}</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                    {studies.map((href, index) => (
                      <a key={href} href={href} className={`${linkStyle} inline-flex items-start gap-1.5 text-sm font-medium`}>
                        <ExternalLink className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        {t(`highlights.${id}.studies.${index}`)}
                      </a>
                    ))}
                  </div>
                </section>
              ))}
            </div>
            <p className="mt-7 max-w-3xl border-l-4 border-primary/50 pl-4 leading-relaxed">{t("limits")}</p>
            <details className="mt-6 rounded-xl border border-border">
              <summary className="cursor-pointer rounded-xl p-4 font-semibold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                {t("list", { total })}
              </summary>
              <div className="flex flex-col gap-6 border-t border-border p-4 sm:p-6">
                {Object.entries(groups).map(([group, ids]) => (
                  <section key={group}>
                    <h4 className="font-heading text-lg font-bold text-primary">{t(`groups.${group}`)} ({ids.length})</h4>
                    <ul role="list" className="mt-2 divide-y divide-border">
                      {ids.map(id => (
                        <li key={id}>
                          <a href={`https://github.com/monarch-initiative/dismech/pull/${id}`}
                            className={`${linkStyle} flex items-baseline gap-3 py-3 text-sm leading-relaxed`}>
                            <span className="shrink-0 font-semibold tabular-nums">#{id}</span>
                            <span className="min-w-0 break-words">{t(`contributions.${id}`)}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </details>
            <a className={`${linkStyle} mt-5 inline-block font-semibold`} href={med13DisMechUrl}>{t("source")}</a>
          </article>
        </details>
      </Card>
    </section>
  );
}
