import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import "../client/src/i18n";
import i18n from "../client/src/i18n";
import { giving, giftCoordinationAction } from "../client/src/config/giving";
import { getActiveCampaignDates, localDateKey } from "../client/src/config/campaignDates";
import { getNextEvent, getUpcomingEvents, getPastEvents } from "../client/src/config/events";
import Fundraise from "../client/src/pages/Fundraise";
import WaysToGive from "../client/src/pages/WaysToGive";
import GetInvolvedSection from "../client/src/components/GetInvolvedSection";
import GetInvolvedPreview from "../client/src/components/GetInvolvedPreview";
import fundraiserCopy from "../client/src/i18n/locales/fundraise.json";
import enCopy from "../client/src/i18n/locales/en.json";
import DatedEventCard from "../client/src/components/DatedEventCard";

const render = (element: React.ReactNode) => renderToStaticMarkup(<Router ssrPath="/fundraise">{element}</Router>);
let checks = 0;
function check(name: string, run: () => void) {
  run();
  checks++;
  console.log(`PASS ${name}`);
}
const original = { ...giving };
try {
  check("campaign-dependent copy switches exactly, without changing the original copy", () => {
    const fallback = {
      heroWithoutCampaign: "Raise money for MED13 syndrome research with an event, a challenge, or a date that matters to your family. Gifts made through the links on this page go to the MED13 Foundation through our fiscal sponsor, Rare Village Foundation.",
      idea1TitleWithoutCampaign: "Birthdays and milestones",
      idea2BodyWithoutCampaign: "Set a distance or a daily challenge and ask people to sponsor you with a gift to the MED13 Foundation.",
      guideline1BodyWithoutCampaign: "Use the donation form at med13.org. Do not collect donations through personal Venmo, Zelle, PayPal, Cash App or personal GoFundMe accounts. We cannot record or acknowledge gifts sent that way.",
      guideline7BodyWithoutCampaign: "Share the donation link med13.org/#donate on Facebook and Instagram rather than starting a Facebook or Instagram fundraiser. We cannot confirm that gifts made through those tools reach the MED13 Foundation.",
    };
    const containsText = (html: string, text: string) => {
      const escaped = renderToStaticMarkup(<span>{text}</span>).slice(6, -7);
      assert(html.includes(escaped), text);
    };
    for (const campaign of ["", "https://givebutter.com/test-only"]) {
      giving.givebutterMed13CampaignUrl = campaign;
      const html = render(<Fundraise />);
      for (const [key, text] of Object.entries(fallback)) {
        assert.equal(fundraiserCopy[key as keyof typeof fundraiserCopy], text);
        const current = fundraiserCopy[key.replace("WithoutCampaign", "") as keyof typeof fundraiserCopy];
        containsText(html, campaign ? current : text);
        assert(!html.includes(renderToStaticMarkup(<span>{campaign ? text : current}</span>).slice(6, -7)));
      }
      containsText(html, fundraiserCopy.idea1Body);
      assert.equal(getActiveCampaignDates("2026-12-01")[0].body, campaign
        ? enCopy.fundraisingUpdates.campaigns.yearEndBody
        : "Tell us about your fundraiser now and share it before December 31.");
      const cardBody = campaign ? enCopy.fundraisingUpdates.cardBody
        : "Raise money with an event, a challenge, or a date that matters to your family. We'll help you set it up.";
      containsText(render(<GetInvolvedSection />), cardBody);
      containsText(render(<GetInvolvedPreview />), cardBody);
      containsText(render(<WaysToGive />), campaign ? enCopy.givingExpansion.fundraiseBody
        : "Raise money with an event, a challenge, or a date that matters to your family.");
    }
    Object.assign(giving, original);
  });
  check("Ways to Give hero depends on employer instructions and general donation stays in this tab", () => {
    for (const instructions of ["", "Approved employer instructions"]) {
      giving.employerMatchInstructions = instructions;
      const html = render(<WaysToGive />);
      assert(html.includes(instructions ? enCopy.givingExpansion.hero
        : "Give online, start a fundraiser, or share miles and points for family travel."));
      const link = html.match(/<a\b[^>]*>Make a general donation[\s\S]*?<\/a>/)?.[0];
      assert(link, "general donation link exists");
      assert(!link.includes('target="_blank"'));
    }
    Object.assign(giving, original);
  });
  check("local calendar date uses local fields, not a UTC conversion", () => {
    assert.equal(localDateKey(new Date(2027, 1, 28, 23, 59)), "2027-02-28");
  });
  for (const [date, expected] of [
    ["2026-12-04", "denver-mini-meetup"],
    ["2026-12-05", "med13-day-2027"],
    ["2027-01-01", "med13-day-2027"],
    ["2027-02-28", "med13-day-2027"],
    ["2027-03-01", undefined],
  ] as const) {
    check(`next event on ${date}`, () => assert.equal(getNextEvent(date)?.id, expected));
  }
  check("year-end campaign expires after the complete end date", () => {
    assert(getActiveCampaignDates("2026-12-31").some((c) => c.id === "year-end-2026"));
    assert(!getActiveCampaignDates("2027-01-01").some((c) => c.id === "year-end-2026"));
  });
  check("MED13 Day expires March 1; family dates always stay", () => {
    assert(getActiveCampaignDates("2027-02-28").some((c) => c.id === "med13-day-2027"));
    assert.deepEqual(getActiveCampaignDates("2027-03-01").map((c) => c.id), ["family-dates"]);
    assert(!getUpcomingEvents("2027-03-01").some((c) => c.id === "med13-day-2027"));
    assert.equal(getPastEvents("2027-03-01")[0].id, "med13-day-2027");
    const day = getPastEvents("2027-03-01")[0];
    const html = render(<DatedEventCard event={day} past />);
    assert(!html.includes("Plan a MED13 Day fundraiser"));
    assert(!html.includes("/fundraise#dates"));
  });
  check("registration primary; no Givebutter section or unapproved guidelines", () => {
    const html = render(<Fundraise />);
    assert(html.includes(giving.fundraiserRegistrationFormUrl));
    assert(html.includes("Tell us about your fundraiser"));
    assert(!html.includes('id="start"'));
    assert(!html.includes("Start your fundraising page"));
    assert(!html.includes("Tax receipts."));
    assert(!html.includes("Gifts from outside the United States."));
    assert.equal((html.match(/<details/g) || []).length, 9);
    for (const id of ["top", "impact", "dates", "ideas", "messages", "first-week", "guidelines", "toolkit", "contact"]) {
      assert(html.includes(`id="${id}"`), `missing ${id}`);
    }
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
  });
  check("all eleven guidelines render after approval", () => {
    giving.guidelinesApproved = true;
    const html = render(<Fundraise />);
    assert.equal((html.match(/<details/g) || []).length, 11);
    assert(!html.includes("Held:"));
    giving.guidelinesApproved = false;
  });
  check("both missing hero links use email and retain the separate story form", () => {
    giving.fundraiserRegistrationFormUrl = "";
    const html = render(<Fundraise />);
    assert(html.includes("Email amy@med13.org"));
    assert(html.includes("Email us about your fundraiser"));
    assert(!html.includes(">Tell us about your fundraiser<"));
    assert(html.includes(giving.shareYourStoryFormUrl));
  });
  check("Givebutter section handles absent registration link", () => {
    giving.givebutterMed13CampaignUrl = "https://givebutter.com/test-only";
    const html = render(<Fundraise />);
    assert(html.includes('id="start"'));
    assert(html.includes("Want help setting up your page or writing your story? Email amy@med13.org."));
    assert(!html.includes(">Tell us about your fundraiser<"));
    giving.fundraiserRegistrationFormUrl = original.fundraiserRegistrationFormUrl;
    const withForm = render(<Fundraise />);
    assert(withForm.includes("fundraiser form</a>"));
    giving.givebutterMed13CampaignUrl = "";
  });
  check("Ways to Give hides every unconfirmed giving method", () => {
    const html = render(<WaysToGive />);
    for (const id of ["give-online", "fundraise", "tribute", "travel"]) assert(html.includes(`id="${id}"`));
    for (const id of ["employer-matching", "daf", "checks", "stock"]) assert(!html.includes(`id="${id}"`));
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert(html.includes(giving.giftCoordinationFormUrl));
  });
  check("approved instructions unlock cards, even without gift coordination form", () => {
    giving.giftCoordinationFormUrl = "";
    giving.employerMatchInstructions = "Approved employer instructions";
    giving.dafInstructions = "Approved DAF instructions";
    giving.checkInstructions = "Approved check instructions";
    giving.stockInstructions = "Approved stock instructions";
    const html = render(<WaysToGive />);
    for (const id of ["employer-matching", "daf", "checks", "stock"]) assert(html.includes(`id="${id}"`));
    assert.equal((html.match(/Email amy@med13.org/g) || []).length, 5);
    assert.equal(giftCoordinationAction().href, "mailto:amy@med13.org");
    const fundraise = render(<Fundraise />);
    assert(fundraise.includes("Many employers match gifts or run giving campaigns."));
    assert(fundraise.includes("/ways-to-give#employer-matching"));
  });
  Object.assign(giving, original);
  check("Get Involved has five pathway cards", () => {
    const html = render(<GetInvolvedSection />);
    assert.equal((html.match(/data-testid="card-(research|board|volunteer|donate|fundraise)"/g) || []).length, 5);
    assert(html.includes("Five ways to make an impact in the MED13 community"));
  });
  await i18n.changeLanguage("es");
  check("fundraising guidelines and new giving copy stay English in Spanish mode", () => {
    assert(render(<Fundraise />).includes("Please read these before you start."));
    assert(render(<WaysToGive />).includes("Give once or monthly by card through our donation form."));
  });
  await i18n.changeLanguage("en");
  check("new copy has no forbidden placeholders or em dashes", () => {
    const copy = JSON.parse(readFileSync("client/src/i18n/locales/fundraise.json", "utf8"));
    for (const [key, value] of Object.entries(copy)) {
      const text = String(value);
      assert(!/—|TODO|lorem|coming soon/i.test(text), key);
      if (!["launchMessage", "reminderMessage", "thankYouMessage"].includes(key)) assert(!/[\[\]]/.test(text), key);
    }
  });
  check("donation widget mount and film component remain unchanged", () => {
    const file = "client/src/components/ClassyDonation.tsx";
    const before = execFileSync("git", ["show", `HEAD:${file}`], { encoding: "utf8" });
    const now = readFileSync(file, "utf8");
    const widget = /<div className="max-w-2xl mx-auto" data-testid="donation-form">[\s\S]*?<\/div>\s*<\/div>/;
    assert.equal(now.match(widget)?.[0], before.match(widget)?.[0]);
    const film = "client/src/components/ConstellationFilm.tsx";
    assert.equal(readFileSync(film, "utf8"), execFileSync("git", ["show", `HEAD:${film}`], { encoding: "utf8" }));
  });
} finally {
  Object.assign(giving, original);
}
console.log(`\n${checks} fundraising checks passed.`);
