import { Calendar, MapPin, Users } from "lucide-react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { DatedEvent } from "@/config/events";

export default function DatedEventCard({ event, past = false }: { event: DatedEvent; past?: boolean }) {
  const { t } = useTranslation();
  const copy = (key: string) => t(key, event.english ? { lng: "en" } : {});
  return (
    <Card lang={event.english ? "en" : undefined} className="mb-6 border-primary/20" data-testid={`card-event-${event.id}`}>
      <CardContent className="flex flex-col gap-6 p-6 sm:p-8">
        <div>
          <h3 className="flex items-start gap-3 font-heading text-xl font-bold text-primary">
            <Users className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
            {event.title ?? copy(event.titleKey!)}
          </h3>
          <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {event.dateLabel ?? copy(event.dateLabelKey!)}
          </p>
          <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {copy(event.locationKey)}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/80">{copy(event.summaryKey)}</p>
          {event.id === "denver-mini-meetup" && <p className="mt-3 text-sm text-muted-foreground">{t("denverMeetup.virtualBody")}</p>}
        </div>
        {!(past && event.hidePastButton) && (
          <Button asChild className="h-auto min-h-10 w-fit max-w-full whitespace-normal text-center">
            <Link href={event.detailLink}>{copy(event.actionKey)}</Link>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
