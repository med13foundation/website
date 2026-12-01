import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { getNextEvent } from "@/config/events";
import { useLocalDate } from "@/hooks/use-local-date";
import DatedEventCard from "@/components/DatedEventCard";

export default function FeaturedEventsPreview() {
  const { t } = useTranslation();
  const nextEvent = getNextEvent(useLocalDate());

  return (
    <section id="events" className="bg-muted py-16 sm:py-20" data-testid="section-featured-events">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">{t("home.featuredEventsEyebrow")}</p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl" data-testid="text-featured-events-title">
            {t("events.title")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{t("home.featuredEventsSubtitle")}</p>
        </div>

        <div className="mx-auto max-w-4xl">
          {nextEvent && <DatedEventCard event={nextEvent} />}
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" asChild data-testid="button-view-all-events">
            <Link href="/news-and-events">
              {t("home.viewAllEvents")} <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ArrowRightIcon() {
  return <span aria-hidden="true" className="ml-2">→</span>;
}