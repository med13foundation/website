import en from "@/i18n/locales/en.json";
import { giving } from "@/config/giving";

const copy = en.fundraisingUpdates.campaigns;

export function localDateKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export const campaignDates = [
  {
    id: "year-end-2026",
    title: copy.yearEndTitle,
    dateLabel: copy.yearEndDate,
    endDate: "2026-12-31",
    body: copy.yearEndBody,
  },
  {
    id: "med13-day-2027",
    title: copy.med13DayTitle,
    dateLabel: copy.med13DayDate,
    endDate: "2027-02-28",
    body: copy.med13DayBody,
  },
  {
    id: "family-dates",
    title: copy.familyTitle,
    dateLabel: copy.familyDate,
    endDate: null,
    body: copy.familyBody,
  },
];

export function getActiveCampaignDates(today = localDateKey()) {
  return campaignDates
    .filter((campaign) => !campaign.endDate || campaign.endDate >= today)
    .map((campaign) => campaign.id === "year-end-2026" && !giving.givebutterMed13CampaignUrl
      ? { ...campaign, body: copy.yearEndBodyWithoutCampaign }
      : campaign);
}
