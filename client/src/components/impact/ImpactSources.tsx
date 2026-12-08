import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";

const sourceLinks: Record<number, { url: string; label: string }> = {
  1: { url: "/science/natural-history-study#study-findings", label: "med13.org/science" },
  3: { url: "https://genie.broadinstitute.org/dashboard", label: "genie.broadinstitute.org/dashboard" },
  4: { url: "https://doi.org/10.1007/s00439-018-1887-y", label: "doi.org/10.1007/s00439-018-1887-y" },
  5: { url: "https://doi.org/10.1101/gad.207720.112", label: "doi.org/10.1101/gad.207720.112" },
};

export function ImpactCitation({ numbers }: { numbers: number[] }) {
  const { t } = useTranslation();
  return (
    <sup className="ml-1 text-xs font-semibold text-[#2f6b67]">
      {numbers.map((number, index) => (
        <Fragment key={number}>
          {index > 0 && ", "}
          <a
            href={`#source-${number}`}
            onClick={() => {
              const disclosure = document.getElementById(`source-${number}`)?.closest("details");
              if (disclosure) disclosure.open = true;
            }}
            aria-label={t("impact.sourceLabel", { number })}
            className="rounded-sm underline decoration-dotted underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {number}
          </a>
        </Fragment>
      ))}
    </sup>
  );
}

export default function ImpactSources() {
  const { t } = useTranslation();
  return (
    <section id="sources" aria-labelledby="impact-sources-title" className="scroll-mt-24 border-t border-border bg-[#f7f5f0] px-4 py-6">
      <details className="group mx-auto max-w-7xl rounded-xl border border-border bg-card">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
          <h2 id="impact-sources-title" className="font-heading text-2xl font-bold text-primary">{t("impact.sourcesTitle")}</h2>
          <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ol className="list-decimal space-y-4 border-t border-border p-5 pl-11 text-sm leading-relaxed text-foreground/80">
          {Array.from({ length: 9 }, (_, index) => index + 1).map((number) => (
            <li key={number} id={`source-${number}`} className="scroll-mt-24">
              {t(`impact.sources.${number}`)}
              {sourceLinks[number] && (
                <>{" "}
                  <a href={sourceLinks[number].url} target="_blank" rel="noopener noreferrer" className="break-words text-[#2f6b67] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                    {sourceLinks[number].label}
                  </a>
                </>
              )}
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
