import { useEffect } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  CalendarDays,
  Camera,
  ChevronDown,
  Clock3,
  ExternalLink,
  FileText,
  Heart,
  MapPin,
  TestTubes,
  Users,
  Video,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const PHOTOS_URL = "https://www.snappr.com/gallery/ee22d0eb-aeae-44b2-b78a-e8969fa28ea5";
const GALLERY_PREVIEWS = [
  { src: "/images/denver-meetup/group-photo.webp", altKey: "photoGroupAlt" },
  { src: "/images/denver-meetup/family-portrait.webp", altKey: "photoFamilyAlt" },
  { src: "/images/denver-meetup/reception-music.webp", altKey: "photoMusicAlt" },
] as const;
const AES_URL = "https://aesnet.org/AES-annual-meeting";
const COMBINEDBRAIN_URL = "https://combinedbrain.org/";
const SIMONS_SEARCHLIGHT_URL = "https://www.simonssearchlight.org/research/what-we-study/med13/";
const MED12_URL = "https://www.med12.org/";
const MED13L_URL = "https://med13l.org/";

const SLIDE_DECKS = [
  {
    id: "welcome",
    number: "01",
    titleKey: "slide1Title",
    presenterKey: "slide1Presenter",
    href: "/events/denver-2026/01-welcome.pdf",
    agendaIndex: 0,
  },
  {
    id: "shared-different",
    number: "02",
    titleKey: "slide2Title",
    presenterKey: "slide2Presenter",
    href: "/events/denver-2026/02-what-is-shared-and-different.pdf",
    agendaIndex: 1,
  },
  {
    id: "seizures-spells",
    number: "03",
    titleKey: "slide3Title",
    presenterKey: "slide3Presenter",
    href: "/events/denver-2026/03-seizures-vs-spells-abbott.pdf",
    agendaIndex: 2,
  },
  {
    id: "fundraising",
    number: "04",
    titleKey: "slide4Title",
    presenterKey: "slide4Presenter",
    href: "/events/denver-2026/04-fundraising-shared-mission.pdf",
    agendaIndex: 3,
  },
  {
    id: "anticipatory-grief",
    number: "05",
    titleKey: "slide5Title",
    presenterKey: "slide5Presenter",
    href: "/events/denver-2026/05-anticipatory-grief-hopfgarten.pdf",
    agendaIndex: 5,
  },
  {
    id: "anticipatory-grief-handout",
    number: "05b",
    titleKey: "slide5bTitle",
    presenterKey: "slide5bPresenter",
    href: "/events/denver-2026/05b-anticipatory-grief-handout.pdf",
    agendaIndex: 5,
    isHandout: true,
  },
  {
    id: "drug-repurposing",
    number: "06",
    titleKey: "slide6Title",
    presenterKey: "slide6Presenter",
    href: "/events/denver-2026/06-drug-repurposing-precision-medicine-ramirez.pdf",
    agendaIndex: 6,
  },
  {
    id: "eeg-biomarker",
    number: "07",
    titleKey: "slide7Title",
    presenterKey: "slide7Presenter",
    href: "/events/denver-2026/07-eeg-as-a-biomarker-pini.pdf",
    agendaIndex: 7,
  },
  {
    id: "closing",
    number: "08",
    titleKey: "slide8Title",
    presenterKey: "slide8Presenter",
    href: "/events/denver-2026/08-closing.pdf",
    agendaIndex: 10,
  },
] as const;

export default function DenverMiniMeetup() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = t("denverMeetup.metaTitle");
    const metaDescription = document.querySelector('meta[name="description"]');
    const previousDescription = metaDescription?.getAttribute("content") ?? null;
    metaDescription?.setAttribute("content", t("denverMeetup.metaDescription"));
    const sectionId = window.location.hash.slice(1);
    if (sectionId === "agenda" || sectionId === "speakers" || sectionId === "photos") {
      window.requestAnimationFrame(() =>
        document.getElementById(sectionId)?.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    } else if (sectionId === "slides") {
      window.requestAnimationFrame(() =>
        document.getElementById("agenda")?.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    }

    return () => {
      document.title = "MED13 Foundation";
      if (metaDescription && previousDescription !== null) {
        metaDescription.setAttribute("content", previousDescription);
      }
    };
  }, [t]);

  const agenda = [
    ["agenda1Time", "agenda1Title", "agenda1Body"],
    ["agenda2Time", "agenda2Title", "agenda2Body"],
    ["agenda3Time", "agenda3Title", "agenda3Body"],
    ["agenda4Time", "agenda4Title", "agenda4Body"],
    ["agenda5Time", "agenda5Title", "agenda5Body"],
    ["agenda6Time", "agenda6Title", "agenda6Body"],
    ["agenda7Time", "agenda7Title", "agenda7Body"],
    ["agenda8Time", "agenda8Title", "agenda8Body"],
    ["agenda9Time", "agenda9Title", "agenda9Body"],
    ["agenda10Time", "agenda10Title", "agenda10Body"],
    ["agendaClosingTime", "slide8Title", "agendaClosingBody"],
    ["agenda11Time", "agenda11Title", "agenda11Body"],
  ] as const;
  const speakers = ["megan", "maria", "nicolo", "katie", "kelly", "amy", "ricardo", "vanessa", "lindsay", "sarah"] as const;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <section className="relative overflow-hidden bg-[#edf7f5] px-4 py-14 sm:py-20">
          <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Button variant="ghost" className="mb-8 px-0 text-primary hover:bg-transparent" asChild>
                <Link href="/news-and-events">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  {t("denverMeetup.back")}
                </Link>
              </Button>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                {(["recapDateTag", "recapFormatTag", "familyTag"] as const).map((key) => (
                  <Badge key={key} variant="secondary">{t(`denverMeetup.${key}`)}</Badge>
                ))}
              </div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                {t("denverMeetup.eyebrow")}
              </p>
              <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight text-primary sm:text-6xl">
                {t("denverMeetup.title")}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground/80 sm:text-xl">
                {t("denverMeetup.thankYouIntro")}
              </p>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/75">
                {t("denverMeetup.thankYouFollowup")}
              </p>
            </div>

            <div className="mx-auto flex w-full max-w-md flex-col items-center justify-center gap-8 p-6 sm:p-8">
              <img
                src="/images/medopathies_alliance_no_bg.png"
                alt={t("denverMeetup.medopathiesLogoAlt")}
                className="w-full max-w-xs object-contain"
              />
              <div className="flex w-full items-center justify-center gap-6">
                <a
                  href={MED12_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 transition-opacity hover:opacity-75"
                  aria-label={t("denverMeetup.med12Link")}
                >
                  <img
                    src="/images/med12_foundation_no_bg.png"
                    alt="The MED12 Foundation"
                    className="mx-auto h-14 w-full object-contain"
                  />
                </a>
                <a
                  href={MED13L_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 transition-opacity hover:opacity-75"
                  aria-label={t("denverMeetup.med13lLink")}
                >
                  <img
                    src="/images/med13l_foundation_trimmed.png"
                    alt="The MED13L Foundation"
                    className="mx-auto h-14 w-full object-contain"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="relative mx-auto mt-10 grid max-w-6xl gap-5 lg:grid-cols-[1.65fr_0.85fr]">
            <div
              id="photos"
              className="flex flex-col justify-between rounded-2xl bg-primary p-6 text-primary-foreground scroll-mt-24 sm:p-7"
              data-testid="card-denver-photos"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Camera className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
                    <h2 className="font-heading text-2xl font-bold">{t("denverMeetup.photosTitle")}</h2>
                  </div>
                  <Button variant="secondary" size="sm" className="hidden sm:inline-flex" asChild>
                    <a href={PHOTOS_URL} target="_blank" rel="noopener noreferrer" data-testid="link-denver-photos">
                      {t("denverMeetup.photosButton")}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-foreground/85">{t("denverMeetup.photosBody")}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3" data-testid="denver-photo-previews">
                  {GALLERY_PREVIEWS.map((photo, index) => (
                    <a
                      key={photo.src}
                      href={PHOTOS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group overflow-hidden rounded-xl bg-primary-foreground/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground ${index === 0 ? "col-span-2 sm:col-span-1" : ""}`}
                    >
                      <img
                        src={photo.src}
                        alt={t(`denverMeetup.${photo.altKey}`)}
                        className="aspect-[4/3] w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                      />
                    </a>
                  ))}
                </div>
              </div>
              <Button variant="secondary" className="mt-5 w-full sm:hidden" asChild>
                <a href={PHOTOS_URL} target="_blank" rel="noopener noreferrer">
                  {t("denverMeetup.photosButton")}
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            <div
              className="flex flex-col justify-between rounded-2xl border border-primary/15 bg-card p-6 sm:p-7"
              data-testid="card-denver-video-coming-soon"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Video className="h-6 w-6 text-primary" aria-hidden="true" />
                  <Badge variant="outline">{t("denverMeetup.videoBadge")}</Badge>
                </div>
                <h2 className="mt-3 font-heading text-2xl font-bold text-primary">{t("denverMeetup.videoTitle")}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("denverMeetup.videoBody")}</p>
              </div>
              <Button variant="outline" className="mt-5 w-full sm:w-auto" asChild>
                <a href="#agenda" data-testid="link-denver-jump-slides">
                  <FileText className="mr-2 h-4 w-4" />
                  {t("denverMeetup.jumpToSlides")}
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-6">
              <Card className="border-primary/15">
                <CardContent className="space-y-6 p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary">
                    <Heart className="h-4 w-4" aria-hidden="true" />
                    <span>{t("denverMeetup.eventSummaryLabel")}</span>
                  </div>
                  <div className="flex gap-3">
                    <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <p className="font-semibold">{t("denverMeetup.date")}</p>
                      <p className="text-sm text-muted-foreground">{t("denverMeetup.day")}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <p className="font-semibold">{t("denverMeetup.time")}</p>
                  </div>
                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <p className="font-semibold">{t("denverMeetup.venue")}</p>
                      <p className="text-sm text-muted-foreground">{t("denverMeetup.address")}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/15" data-testid="card-denver-rare-reception">
                <CardContent className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary">{t("denverMeetup.receptionDetailsLabel")}</p>
                  <h2 className="mt-2 font-heading text-xl font-bold">{t("denverMeetup.receptionTitle")}</h2>
                  <div className="mt-4 flex items-start gap-2 text-sm">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="font-semibold">{t("denverMeetup.receptionVenue")}</p>
                      <p className="mt-1 text-muted-foreground">{t("denverMeetup.receptionAddress")}</p>
                    </div>
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="h-4 w-4 shrink-0 text-primary" />
                    {t("denverMeetup.receptionDate")}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t("denverMeetup.receptionRecap")}</p>
                  <Button variant="outline" className="mt-5 w-full" asChild>
                    <a href={PHOTOS_URL} target="_blank" rel="noopener noreferrer" data-testid="link-denver-rare-reception">
                      <Camera className="mr-2 h-4 w-4" />
                      {t("denverMeetup.receptionPhotosLink")}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <div className="rounded-2xl border border-primary/15 bg-primary/5 p-5">
                <TestTubes className="h-6 w-6 text-primary" />
                <h2 className="mt-3 font-heading text-xl font-bold">{t("denverMeetup.biosampleTitle")}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("denverMeetup.biosampleBody")}</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <a
                    href={COMBINEDBRAIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-20 items-center justify-center p-3 transition-opacity hover:opacity-75"
                    aria-label={t("denverMeetup.combinedBrainLink")}
                  >
                    <img src="/images/combined_brain.png" alt="COMBINEDBrain" className="max-h-12 w-full object-contain" />
                  </a>
                  <a
                    href={SIMONS_SEARCHLIGHT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-20 items-center justify-center p-3 transition-opacity hover:opacity-75"
                    aria-label={t("denverMeetup.simonsLink")}
                  >
                    <img src="/images/simons-searchlight-logo.png" alt="Simons Searchlight" className="max-h-12 w-full object-contain" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-secondary/30 bg-secondary/10 p-5">
                <Users className="h-6 w-6 text-primary" />
                <h2 className="mt-3 font-heading text-xl font-bold">{t("denverMeetup.supportTitle")}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("denverMeetup.supportBody")}</p>
                <Button variant="ghost" className="mt-3 h-auto p-0 underline underline-offset-4" asChild>
                  <a href={AES_URL} target="_blank" rel="noopener noreferrer">
                    {t("denverMeetup.aesLink")}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="space-y-10">
              <div id="agenda" className="scroll-mt-24" data-testid="section-denver-agenda">
                <h2 className="font-heading text-3xl font-bold text-primary">{t("denverMeetup.agendaTitle")}</h2>
                <p className="mt-2 text-muted-foreground">{t("denverMeetup.agendaNote")}</p>
                <div className="mt-6 divide-y rounded-2xl border bg-card px-5">
                  {agenda.map(([time, title, body], index) => {
                    const matchingDecks = SLIDE_DECKS.filter((deck) => deck.agendaIndex === index);
                    return (
                      <div key={time} className="grid gap-3 py-5 sm:grid-cols-[8rem_1fr]">
                        <p className="font-semibold text-secondary">{t(`denverMeetup.${time}`)}</p>
                        <div>
                          <h3 className="font-heading font-bold">{t(`denverMeetup.${title}`)}</h3>
                          {body && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(`denverMeetup.${body}`)}</p>}
                          {matchingDecks.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {matchingDecks.map((deck) => (
                                <Button
                                  key={deck.id}
                                  variant="outline"
                                  size="sm"
                                  asChild
                                  data-testid={`denver-slide-${deck.id}`}
                                >
                                  <a href={deck.href} target="_blank" rel="noopener noreferrer">
                                    <FileText className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
                                    {"isHandout" in deck && deck.isHandout ? t("denverMeetup.openHandoutPdf") : t("denverMeetup.openSlidePdf")}
                                  </a>
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <section id="speakers" className="scroll-mt-24" aria-labelledby="denver-speakers-title" data-testid="section-denver-speakers">
                <h2 id="denver-speakers-title" className="font-heading text-3xl font-bold text-primary">{t("denverMeetup.speakersTitle")}</h2>
                <p className="mt-2 text-muted-foreground">{t("denverMeetup.speakersNote")}</p>
                <div className="mt-6 divide-y rounded-2xl border bg-card px-5">
                  {speakers.map((speaker) => (
                    <details key={speaker} className="group py-4" data-testid={`denver-speaker-${speaker}`}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                        <span className="flex min-w-0 items-center gap-4">
                          <img
                            src={`/images/denver-speakers/${speaker}.webp`}
                            alt={t(`denverMeetup.speakers.${speaker}.name`)}
                            width={64}
                            height={80}
                            loading="lazy"
                            className="h-20 w-16 shrink-0 rounded-lg bg-muted object-contain"
                          />
                          <span className="min-w-0">
                            <span className="block font-heading font-bold text-primary">{t(`denverMeetup.speakers.${speaker}.name`)}</span>
                            <span className="mt-1 block text-sm text-muted-foreground">{t(`denverMeetup.speakers.${speaker}.role`)}</span>
                          </span>
                        </span>
                        <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t(`denverMeetup.speakers.${speaker}.bio`)}</p>
                    </details>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
