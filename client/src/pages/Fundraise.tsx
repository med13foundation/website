import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { ArrowRight, Check, Copy as CopyIcon, Mail, MessageCircle, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ConstellationFilm from "@/components/ConstellationFilm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { giving } from "@/config/giving";
import { getActiveCampaignDates } from "@/config/campaignDates";
import { useLocalDate } from "@/hooks/use-local-date";
import "./fundraise-giving-cards.css";

const sectionClass = "scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20";
const wrapperClass = "mx-auto max-w-6xl";
const headingClass = "font-heading text-3xl font-bold text-primary sm:text-4xl";
const emailHref = `mailto:${giving.fundraisingContactEmail}`;

const guidelines = [
  ["guideline1Title", "guideline1Body"],
  ["guideline2Title", "guideline2Body"],
  ["guideline3Title", "guideline3Body"],
  ["guideline4Title", "guideline4Body"],
  ["guideline5Title", "guideline5Body"],
  ["guideline6Title", "guideline6Body"],
  ["guideline7Title", "guideline7Body"],
  ["guideline8Title", "guideline8Body"],
  ["guideline9Title", "guideline9Body"],
  ["guideline10Title", "guideline10Body"],
  ["guideline11Title", "guideline11Body"],
] as const;

export default function Fundraise() {
  const { t } = useTranslation("fundraise", { lng: "en" });
  const [copied, setCopied] = useState<number | null>(null);
  const [copyFailed, setCopyFailed] = useState<number | null>(null);
  const today = useLocalDate();
  const dates = getActiveCampaignDates(today);
  const hasGivebutter = Boolean(giving.givebutterMed13CampaignUrl);
  const hasRegistration = Boolean(giving.fundraiserRegistrationFormUrl);

  useEffect(() => {
    const scrollToHash = () => {
      if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    };
    const timer = window.setTimeout(scrollToHash, 0);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  useEffect(() => {
    document.title = t("metaTitle");
    const meta = document.querySelector('meta[name="description"]');
    const previous = meta?.getAttribute("content") ?? null;
    meta?.setAttribute("content", t("metaDescription"));
    return () => {
      document.title = "MED13 Foundation";
      if (meta && previous !== null) meta.setAttribute("content", previous);
    };
  }, [t]);

  useEffect(() => {
    if (copied === null) return;
    const timeout = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copyMessage(message: string, index: number) {
    setCopyFailed(null);
    setCopied(null);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(message);
      setCopied(index);
    } catch {
      setCopyFailed(index);
    }
  }

  const messages = [
    { label: t("launch"), text: t("launchMessage") },
    { label: t("reminder"), text: t("reminderMessage") },
    { label: t("thankYou"), text: t("thankYouMessage") },
  ];

  const ideas = [
    { title: t(hasGivebutter ? "idea1Title" : "idea1TitleWithoutCampaign"), body: t("idea1Body"), number: "01" },
    { title: t("idea2Title"), body: t(hasGivebutter ? "idea2Body" : "idea2BodyWithoutCampaign"), number: "02" },
    { title: t("idea3Title"), body: t("idea3Body"), number: "03" },
    { title: t("idea4Title"), body: t("idea4Body"), number: "04" },
  ];

  const week = [
    { text: t("week1") },
    { text: t("week2") },
    { text: hasRegistration ? t("week3") : t("week3Fallback"), href: hasRegistration ? giving.fundraiserRegistrationFormUrl : emailHref, external: hasRegistration },
    { text: t("week4") },
    { text: t("week5") },
  ];

  return (
    <div className="fundraise-page min-h-[100dvh] bg-background">
      <Navigation />
      <main lang="en">
        <section id="top" className="relative overflow-hidden bg-[#e9f5f3] px-4 py-16 sm:px-6 sm:py-24">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-secondary">{t("eyebrow")}</p>
            <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight text-primary sm:text-6xl">{t("title")}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground/80 sm:text-xl">{t(hasGivebutter ? "hero" : "heroWithoutCampaign")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {hasGivebutter && (
                <Button asChild size="lg" className="min-h-12 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  <a href={giving.givebutterMed13CampaignUrl} target="_blank" rel="noopener noreferrer">
                    {t("startFundraiser")} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              )}
              {hasRegistration && (
                <Button asChild size="lg" variant={hasGivebutter ? "outline" : "default"} className="min-h-12 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  <a href={giving.fundraiserRegistrationFormUrl} target="_blank" rel="noopener noreferrer">
                    {t("tellUs")} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              )}
              {!hasGivebutter && !hasRegistration && (
                <Button asChild size="lg" className="min-h-12 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  <a href={emailHref}><Mail className="mr-2 h-4 w-4" aria-hidden="true" />{t("emailAmy")}</a>
                </Button>
              )}
            </div>
          </div>
        </section>

        {hasGivebutter && (
          <section id="start" className={`${sectionClass} bg-background`}>
            <div className={wrapperClass}>
              <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                <div>
                  <h2 className={headingClass}>{t("startTitle")}</h2>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                  <ol className="space-y-5">
                    {[t("step1"), t("step2"), t("step3"), t("step4")].map((step, index) => (
                      <li key={step} className="flex items-start gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-semibold text-primary">{index + 1}</span>
                        <span className="pt-1 leading-relaxed text-foreground/85">{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-7 space-y-3 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
                    {hasRegistration ? (
                      <p>
                        {t("helpPageLink").split(t("fundraiserForm"))[0]}
                        <a className="font-semibold text-primary underline underline-offset-4 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href={giving.fundraiserRegistrationFormUrl} target="_blank" rel="noopener noreferrer">{t("fundraiserForm")}</a>
                        {t("helpPageLink").split(t("fundraiserForm"))[1]}
                      </p>
                    ) : <p>{t("helpPageFallback")}</p>}
                    {giving.shareYourStoryFormUrl && (
                      <p>
                        {t("storyFormNote").split(t("storyForm"))[0]}
                        <a className="font-semibold text-primary underline underline-offset-4 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href={giving.shareYourStoryFormUrl} target="_blank" rel="noopener noreferrer">{t("storyForm")}</a>
                        {t("storyFormNote").split(t("storyForm"))[1]}
                      </p>
                    )}
                  </div>
                  <Button asChild className="mt-6 min-h-11">
                    <a href={giving.givebutterMed13CampaignUrl} target="_blank" rel="noopener noreferrer">{t("openCampaign")} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}

        <section id="impact" className="bg-[#f2f7f6] px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary"><Sparkles className="h-6 w-6" aria-hidden="true" /></div>
              <div>
                <h2 className="font-heading text-2xl font-bold text-primary">{t("impactTitle")}</h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">{t("impactBody")}</p>
              </div>
            </div>
            <Link href={giving.paths.impact} className="inline-flex shrink-0 items-center gap-2 font-semibold text-primary underline underline-offset-4 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              {t("seeProgress")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section id="dates" className={`${sectionClass} bg-background`}>
          <div className={wrapperClass}>
            <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className={headingClass}>{t("datesTitle")}</h2>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {dates.map((item, index) => (
                <Card key={item.id} className={`mf-card ${item.id === "med13-day-2027" ? "mf-tone-coral mf-gradient-strip" : item.id === "year-end-2026" ? "mf-tone-teal" : "mf-tone-cream"} h-full border-border transition-transform duration-200 hover:-translate-y-1`}>
                  <CardContent className="p-6 sm:p-7">
                    <p className="mb-5 font-mono text-xs font-semibold tracking-[0.12em] text-secondary">0{index + 1}</p>
                    <h3 className="font-heading text-xl font-bold text-primary">{item.title}</h3>
                    <p className="mt-2 text-sm font-semibold text-foreground/75">{item.dateLabel}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="ideas" className={`${sectionClass} bg-[#f2f7f6]`}>
          <div className={wrapperClass}>
            <div className="mb-9 max-w-2xl">
              <h2 className={headingClass}>{t("ideasTitle")}</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {ideas.map((idea) => (
                <Card key={idea.number} className={`mf-card mf-idea-card mf-tone-${idea.number === "01" || idea.number === "04" ? "teal" : "coral"} h-full border-border bg-card transition-transform duration-200 hover:-translate-y-1`}>
                  <CardContent className="flex gap-5 p-6 sm:p-7">
                    <span className="font-mono text-sm font-semibold text-secondary">{idea.number}</span>
                    <div><h3 className="font-heading text-xl font-bold text-primary">{idea.title}</h3><p className="mt-3 text-sm leading-relaxed text-foreground/75">{idea.body}</p></div>
                  </CardContent>
                </Card>
              ))}
              {giving.employerMatchInstructions && (
                <Card className="h-full border-border bg-card transition-transform duration-200 hover:-translate-y-1">
                  <CardContent className="flex gap-5 p-6 sm:p-7">
                    <span className="font-mono text-sm font-semibold text-secondary">05</span>
                    <div>
                      <h3 className="font-heading text-xl font-bold text-primary">{t("idea5Title")}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/75">{t("idea5Body")}</p>
                      <Link href={giving.paths.employerMatching} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{t("matchingLink")} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </section>

        <section id="messages" className={`${sectionClass} bg-background`}>
          <div className={wrapperClass}>
            <div className="mb-9 max-w-2xl">
              <h2 className={headingClass}>{t("messagesTitle")}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{t("messagesIntro")}</p>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {messages.map((message, index) => (
                <Card key={message.label} className={`mf-card mf-message-card mf-tone-${index === 0 ? "teal" : index === 1 ? "cream" : "coral"} flex h-full flex-col border-border`}>
                  <CardHeader className="pb-3"><h3 className="font-heading text-xl font-semibold text-primary">{message.label}</h3></CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <p className="flex-1 rounded-lg bg-[#f2f7f6] p-4 text-sm leading-relaxed text-foreground/80">{message.text}</p>
                    <Button type="button" variant="outline" className={`mf-copy-button mf-copy-${index === 0 ? "teal" : index === 1 ? "cream" : "coral"} mt-5 min-h-11 w-full focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`} aria-label={`${t("copy")} ${message.label}`} onClick={() => void copyMessage(message.text, index)}>
                      {copied === index ? <Check className="mr-2 h-4 w-4" aria-hidden="true" /> : <CopyIcon className="mr-2 h-4 w-4" aria-hidden="true" />}
                      {copied === index ? t("copied") : t("copy")}
                    </Button>
                    <span role="status" className="sr-only">{copied === index ? t("copied") : ""}</span>
                    {copyFailed === index && <p role="alert" className="mt-3 text-sm text-destructive">{t("copyFailure")}</p>}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="first-week" className={`${sectionClass} bg-[#f2f7f6]`}>
          <div className={wrapperClass}>
            <div className="mb-9">
              <h2 className={headingClass}>{t("firstWeekTitle")}</h2>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {week.map((item, index) => (
                <li key={item.text} className="mf-card mf-week-tile flex min-h-36 flex-col rounded-xl border border-border bg-card p-5 shadow-sm">
                  <span className="font-mono text-sm font-semibold text-secondary">0{index + 1}</span>
                  {item.href ? (
                    <a className="mt-4 font-heading font-bold leading-snug text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href={item.href} {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{item.text}</a>
                  ) : <span className="mt-4 font-heading font-bold leading-snug text-primary">{item.text}</span>}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="guidelines" className={`${sectionClass} bg-background`}>
          <div className="mx-auto max-w-4xl">
            <div className="mb-8">
              <h2 className={headingClass}>{t("guidelinesTitle")}</h2>
              <p className="mt-3 text-muted-foreground">{t("guidelinesIntro")}</p>
            </div>
            <div className="mf-guidelines-box divide-y divide-border rounded-xl border border-border bg-card px-5 sm:px-7">
              {guidelines.map(([title, body], index) => {
                if (index > 8 && !giving.guidelinesApproved) return null;
                return (
                  <details key={title} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading font-bold text-primary marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                      {t(title)}
                      <span className="mf-guidelines-mark font-mono text-lg text-secondary transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="max-w-3xl pt-4 text-sm leading-relaxed text-foreground/75">{t(!hasGivebutter && (index === 0 || index === 6) ? `${body}WithoutCampaign` : body)}</p>
                  </details>
                );
              })}
            </div>
          </div>
        </section>

        <section id="toolkit" className={`${sectionClass} bg-[#f2f7f6]`}>
          <div className={wrapperClass}>
            <div className="mb-9 max-w-2xl">
              <h2 className={headingClass}>{t("toolkitTitle")}</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="mf-card mf-tone-teal border-border bg-card">
                <CardContent className="flex h-full min-h-40 flex-col justify-between p-6">
                  <div className="mf-toolkit-icon mf-icon-teal flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary"><MessageCircle className="h-5 w-5" aria-hidden="true" /></div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-primary"><a className="underline decoration-secondary underline-offset-4 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="#constellation-film">{t("watchConstellation")}</a></h3>
                </CardContent>
              </Card>
              <Card className="mf-card mf-tone-coral border-border bg-card">
                <CardContent className="flex h-full min-h-40 flex-col justify-between p-6">
                  <div className="mf-toolkit-icon mf-icon-coral flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary"><Sparkles className="h-5 w-5" aria-hidden="true" /></div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-primary"><a className="underline decoration-secondary underline-offset-4 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href={giving.paths.starOfMonth}>{t("readStar")}</a></h3>
                </CardContent>
              </Card>
              {giving.shareYourStoryFormUrl && (
                <Card className="mf-card mf-tone-cream border-border bg-card">
                  <CardContent className="flex h-full min-h-40 flex-col justify-between p-6">
                    <div className="mf-toolkit-icon mf-icon-rust flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary"><Mail className="h-5 w-5" aria-hidden="true" /></div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-primary"><a className="underline decoration-secondary underline-offset-4 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href={giving.shareYourStoryFormUrl} target="_blank" rel="noopener noreferrer">{t("shareStory")}</a></h3>
                  </CardContent>
                </Card>
              )}
              <Card className="mf-card mf-tone-teal border-border bg-card">
                <CardContent className="flex h-full min-h-40 flex-col justify-between p-6">
                  <div className="mf-toolkit-icon mf-icon-teal flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary"><ArrowRight className="h-5 w-5" aria-hidden="true" /></div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-primary"><Link className="underline decoration-secondary underline-offset-4 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href={giving.paths.impact}>{t("seeProgress")}</Link></h3>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        <ConstellationFilm />

        <section id="contact" className="bg-[#e9f5f3] px-4 py-14 sm:px-6 sm:py-20">
          <div className="mf-questions-box mx-auto flex max-w-6xl flex-col gap-7 rounded-2xl border border-primary/10 bg-card/80 p-6 shadow-sm sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className={headingClass}>{t("questionsTitle")}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{t("questionsBody")}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="min-h-12">
                <a href={emailHref}><Mail className="mr-2 h-4 w-4" aria-hidden="true" />{t("emailAmy")}</a>
              </Button>
              {hasRegistration && (
                <Button asChild size="lg" variant="outline" className="min-h-12">
                  <a href={giving.fundraiserRegistrationFormUrl} target="_blank" rel="noopener noreferrer">{t("tellUs")}</a>
                </Button>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
