import { campaignDates, localDateKey } from "./campaignDates";
import { giving } from "./giving";

const med13Day = campaignDates.find((campaign) => campaign.id === "med13-day-2027")!;

export type DatedEvent = {
  id: string;
  titleKey?: string;
  title?: string;
  dateLabelKey?: string;
  dateLabel?: string;
  startDate: string;
  endDate: string;
  locationKey: string;
  summaryKey: string;
  detailLink: string;
  actionKey: string;
  english?: boolean;
  hidePastButton?: boolean;
};

/** Only dated events participate in selection. Undated community resources remain separate. */
export const datedEvents: DatedEvent[] = [
  {
    id: "hope-practice",
    titleKey: "hopePractice.title",
    dateLabelKey: "hopePractice.cardDate",
    startDate: "2026-09-27",
    endDate: "2026-09-27",
    locationKey: "hopePractice.venue",
    summaryKey: "hopePractice.cardBlurb",
    detailLink: "/news-and-events/hope-is-a-practice",
    actionKey: "hopePractice.details",
  },
  {
    id: "gala",
    titleKey: "gala.eventCardTitle",
    dateLabelKey: "gala.eventCardDate",
    startDate: "2026-10-10",
    endDate: "2026-10-10",
    locationKey: "gala.location",
    summaryKey: "gala.eventCardDesc",
    detailLink: "/gala",
    actionKey: "gala.eventCardButton",
  },
  {
    id: "symposium",
    titleKey: "symposium.title",
    dateLabelKey: "symposium.date",
    startDate: "2026-10-09",
    endDate: "2026-10-09",
    locationKey: "symposium.format",
    summaryKey: "symposium.eventCardDesc",
    detailLink: "/symposium",
    actionKey: "symposium.eventCardButton",
  },
  {
    id: "denver-mini-meetup",
    titleKey: "denverMeetup.title",
    dateLabelKey: "denverMeetup.cardDate",
    startDate: "2026-12-04",
    endDate: "2026-12-04",
    locationKey: "denverMeetup.venue",
    summaryKey: "denverMeetup.cardBlurb",
    detailLink: "/news-and-events/denver-mini-medopathies-meetup",
    actionKey: "denverMeetup.details",
  },
  {
    id: med13Day.id,
    title: med13Day.title,
    dateLabel: med13Day.dateLabel,
    startDate: med13Day.endDate!,
    endDate: med13Day.endDate!,
    locationKey: "fundraisingUpdates.med13DayTag",
    summaryKey: "fundraisingUpdates.med13DaySummary",
    detailLink: `${giving.paths.fundraise}#dates`,
    actionKey: "fundraisingUpdates.med13DayAction",
    english: true,
    hidePastButton: true,
  },
];

export function getUpcomingEvents(today = localDateKey()) {
  return datedEvents.filter((event) => event.endDate >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function getPastEvents(today = localDateKey()) {
  return datedEvents.filter((event) => event.endDate < today)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export function getNextEvent(today = localDateKey()) {
  return getUpcomingEvents(today)[0];
}
