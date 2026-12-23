import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  CalendarDays,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ExternalLink,
  FileText,
  Heart,
  MapPin,
  Play,
  TestTubes,
  Users,
  Video,
  X,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const RECEPTION_PHOTOS_URL = "https://www.snappr.com/gallery/ee22d0eb-aeae-44b2-b78a-e8969fa28ea5";
const VIDEOS_PLAYLIST_URL = "https://www.youtube.com/playlist?list=PLX3noV43DLI0";

const DAYTIME_MEETUP_PHOTOS = [
  { src: "/images/denver-meetup/meetup-group-backdrop.webp", key: "meetupGroupBackdrop" },
  { src: "/images/denver-meetup/ricardo-drug-repurposing.webp", key: "ricardoDrugRepurposing" },
  { src: "/images/denver-meetup/nicolo-eeg-biomarker.webp", key: "nicoloEegBiomarker" },
  { src: "/images/denver-meetup/nicolo-data-ownership.webp", key: "nicoloDataOwnership" },
  { src: "/images/denver-meetup/family-backdrop-portrait.webp", key: "familyBackdropPortrait" },
  { src: "/images/denver-meetup/parent-child-portrait.webp", key: "parentChildPortrait" },
  { src: "/images/denver-meetup/families-hugging.webp", key: "familiesHugging" },
  { src: "/images/denver-meetup/ricardo-vanessa-portrait.webp", key: "ricardoVanessaPortrait" },
  { src: "/images/denver-meetup/lindsay-onboarding-session.webp", key: "lindsayOnboardingSession" },
  { src: "/images/denver-meetup/attendees-listening.webp", key: "attendeesListening" },
  { src: "/images/denver-meetup/families-table-conversation.webp", key: "familiesTableConversation" },
  { src: "/images/denver-meetup/family-table-moment.webp", key: "familyTableMoment" },
  { src: "/images/denver-meetup/family-table-portrait.webp", key: "familyTablePortrait" },
] as const;

const LUCKY_STRIKE_PHOTOS = [
  { src: "/images/denver-meetup/lucky-strike-conversation.webp", key: "luckyStrikeConversation" },
  { src: "/images/denver-meetup/lucky-strike-dinner.webp", key: "luckyStrikeDinner" },
  { src: "/images/denver-meetup/lucky-strike-group.webp", key: "luckyStrikeGroup" },
] as const;

const RECEPTION_PREVIEW_PHOTOS = [
  { src: "/images/denver-meetup/group-photo.webp", altKey: "photoGroupAlt" },
  { src: "/images/denver-meetup/family-portrait.webp", altKey: "photoFamilyAlt" },
  { src: "/images/denver-meetup/reception-music.webp", altKey: "photoMusicAlt" },
] as const;

type GalleryTab = "meetup" | "luckyStrike" | "reception";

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
  const [activeGallery, setActiveGallery] = useState<GalleryTab>("meetup");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const currentGalleryPhotos = activeGallery === "luckyStrike" ? LUCKY_STRIKE_PHOTOS : DAYTIME_MEETUP_PHOTOS;

  useEffect(() => {
    document.title = t("denverMeetup.metaTitle");
    const metaDescription = document.querySelector('meta[name="description"]');
    const previousDescription = metaDescription?.getAttribute("content") ?? null;
    metaDescription?.setAttribute("content", t("denverMeetup.metaDescription"));
    const sectionId = window.location.hash.slice(1);
    if (sectionId === "agenda" || sectionId === "speakers" || sectionId === "photos" || sectionId === "videos") {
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

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const total = currentGalleryPhotos.length;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePhotoIndex(null);
      } else if (event.key === "ArrowRight") {
        setActivePhotoIndex((prev) => (prev === null ? null : (prev + 1) % total));
      } else if (event.key === "ArrowLeft") {
        setActivePhotoIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePhotoIndex, currentGalleryPhotos.length]);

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

  const activePhoto = activePhotoIndex !== null ? currentGalleryPhotos[activePhotoIndex] ?? null : null;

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
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <a href="#photos" data-testid="link-denver-photos">
                    <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
                    {t("denverMeetup.heroJumpPhotos")}
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#videos" data-testid="link-denver-youtube-hero">
                    <Video className="mr-2 h-4 w-4" aria-hidden="true" />
                    {t("denverMeetup.videoTitle")}
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#agenda" data-testid="link-denver-jump-slides">
                    <FileText className="mr-2 h-4 w-4" aria-hidden="true" />
                    {t("denverMeetup.jumpToSlides")}
                  </a>
                </Button>
              </div>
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
        </section>

        <section
          id="photos"
          aria-labelledby="denver-photos-title"
          className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16"
          data-testid="section-denver-photo-gallery"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">
                  {t("denverMeetup.photosSectionEyebrow")}
                </p>
                <h2 id="denver-photos-title" className="mt-2 font-heading text-3xl font-bold text-primary sm:text-4xl">
                  {t("denverMeetup.photosSectionTitle")}
                </h2>
                <p className="mt-2 max-w-3xl text-muted-foreground">
                  {t("denverMeetup.photosSectionIntro")}
                </p>
              </div>
              {activeGallery !== "reception" && (
                <p className="text-sm font-medium text-primary/80" data-testid="text-denver-photo-credit">
                  {t("denverMeetup.photoCredit")}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label={t("denverMeetup.photosSectionTitle")}>
              <Button
                type="button"
                role="tab"
                aria-selected={activeGallery === "meetup"}
                variant={activeGallery === "meetup" ? "default" : "outline"}
                onClick={() => {
                  setActiveGallery("meetup");
                  setActivePhotoIndex(null);
                }}
                data-testid="tab-denver-gallery-meetup"
              >
                {t("denverMeetup.galleryTabs.meetup", { count: DAYTIME_MEETUP_PHOTOS.length })}
              </Button>
              <Button
                type="button"
                role="tab"
                aria-selected={activeGallery === "luckyStrike"}
                variant={activeGallery === "luckyStrike" ? "default" : "outline"}
                onClick={() => {
                  setActiveGallery("luckyStrike");
                  setActivePhotoIndex(null);
                }}
                data-testid="tab-denver-gallery-lucky-strike"
              >
                {t("denverMeetup.galleryTabs.luckyStrike", { count: LUCKY_STRIKE_PHOTOS.length })}
              </Button>
              <Button
                type="button"
                role="tab"
                aria-selected={activeGallery === "reception"}
                variant={activeGallery === "reception" ? "default" : "outline"}
                onClick={() => {
                  setActiveGallery("reception");
                  setActivePhotoIndex(null);
                }}
                data-testid="tab-denver-gallery-reception"
              >
                {t("denverMeetup.galleryTabs.reception")}
              </Button>
            </div>

            {activeGallery === "reception" ? (
              <div className="mt-6 rounded-2xl border border-primary/15 bg-card p-6 sm:p-8" data-testid="panel-denver-gallery-reception">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-primary">{t("denverMeetup.receptionTitle")}</h3>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {t("denverMeetup.receptionRecap")}
                    </p>
                  </div>
                  <Button asChild>
                    <a href={RECEPTION_PHOTOS_URL} target="_blank" rel="noopener noreferrer" data-testid="link-denver-reception-gallery">
                      <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
                      {t("denverMeetup.receptionPhotosLink")}
                      <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {RECEPTION_PREVIEW_PHOTOS.map((photo) => (
                    <a
                      key={photo.src}
                      href={RECEPTION_PHOTOS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group overflow-hidden rounded-xl border border-primary/10 bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <img
                        src={photo.src}
                        alt={t(`denverMeetup.${photo.altKey}`)}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {currentGalleryPhotos.map((photo, index) => {
                  const photoAlt = t(
                    activeGallery === "luckyStrike"
                      ? "denverMeetup.luckyStrikePhotoAlt"
                      : "denverMeetup.meetupPhotoAlt",
                    { number: index + 1 },
                  );
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActivePhotoIndex(index)}
                      className="group overflow-hidden rounded-2xl border border-primary/10 bg-muted transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      data-testid={`denver-gallery-photo-${index}`}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={photo.src}
                          alt={photoAlt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section
          id="videos"
          aria-labelledby="denver-videos-title"
          className="scroll-mt-24 border-y border-primary/10 bg-[#f2f7f6] px-4 py-14 sm:px-6 sm:py-16"
          data-testid="section-denver-videos"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-warm">
                {t("denverMeetup.videoSectionEyebrow")}
              </p>
              <h2 id="denver-videos-title" className="mt-2 font-heading text-3xl font-bold text-primary sm:text-4xl">
                {t("denverMeetup.videoSectionTitle")}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground/80">
                {t("denverMeetup.videoSectionIntro")}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {t("denverMeetup.videoPrivacyNote")}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <a
                    href={VIDEOS_PLAYLIST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-denver-youtube-playlist"
                  >
                    {t("denverMeetup.videoOpenPlaylist")}
                    <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#agenda">
                    <FileText className="mr-2 h-4 w-4" aria-hidden="true" />
                    {t("denverMeetup.jumpToSlides")}
                  </a>
                </Button>
              </div>
            </div>

            <a
              href={VIDEOS_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-video overflow-hidden rounded-2xl bg-primary shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              aria-label={t("denverMeetup.videoOpenPlaylist")}
              data-testid="link-denver-youtube-preview"
            >
              <img
                src="/images/denver-meetup/ricardo-drug-repurposing.webp"
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                </span>
              </span>
            </a>
          </div>
        </section>

        <section className="border-t border-primary/10 px-4 py-12 sm:py-16">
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
                    <a href={RECEPTION_PHOTOS_URL} target="_blank" rel="noopener noreferrer" data-testid="link-denver-rare-reception">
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

      {activePhoto && activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(
            activeGallery === "luckyStrike"
              ? "denverMeetup.luckyStrikePhotoAlt"
              : "denverMeetup.meetupPhotoAlt",
            { number: activePhotoIndex + 1 },
          )}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setActivePhotoIndex(null)}
          data-testid="denver-photo-lightbox"
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhotoIndex(null)}
              aria-label={t("denverMeetup.lightboxClose")}
              className="absolute right-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative flex w-full items-center justify-center">
              <button
                type="button"
                onClick={() => setActivePhotoIndex((activePhotoIndex - 1 + currentGalleryPhotos.length) % currentGalleryPhotos.length)}
                aria-label={t("denverMeetup.lightboxPrev")}
                className="mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:mr-4"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>

              <img
                src={activePhoto.src}
                alt={t(
                  activeGallery === "luckyStrike"
                    ? "denverMeetup.luckyStrikePhotoAlt"
                    : "denverMeetup.meetupPhotoAlt",
                  { number: activePhotoIndex + 1 },
                )}
                className="max-h-[78vh] w-auto max-w-[calc(100%-6rem)] rounded-xl object-contain"
              />

              <button
                type="button"
                onClick={() => setActivePhotoIndex((activePhotoIndex + 1) % currentGalleryPhotos.length)}
                aria-label={t("denverMeetup.lightboxNext")}
                className="ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:ml-4"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 max-w-2xl text-center text-white">
              <p className="text-xs text-white/80 sm:text-sm">
                {activePhotoIndex + 1} / {currentGalleryPhotos.length} · {t("denverMeetup.photoCredit")}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
