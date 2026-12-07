import { giving } from "@/config/giving";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import logoUrl from "@assets/Med 13_1764216026949.png";
import { scienceSections } from "@/content/science";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-3 rounded-lg">
            <img 
              src={logoUrl} 
              alt="MED13 Foundation Logo" 
              className="h-12 w-12" 
              data-testid="logo-image"
            />
            <span className="hidden sm:inline text-lg font-heading font-bold text-primary" data-testid="logo-text">
              {t('nav.logo')}
            </span>
          </Link>

          <div className="hidden xl:flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md outline-none"
                data-testid="button-about-menu"
              >
                {t('nav.about')}
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <DropdownMenuItem asChild>
                  <Link href="/who-we-are" data-testid="link-about-overview">
                    {t('nav.aboutOverview')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/who-we-are#our-story" data-testid="link-about-story">
                    {t('nav.aboutStory')}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/who-we-are#board-of-directors" data-testid="link-about-board">
                    {t('nav.aboutBoard')}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/who-we-are#our-team" data-testid="link-about-team">
                    {t('nav.aboutTeam')}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/who-we-are#scientific-advisory-board" data-testid="link-about-scientific-advisors">
                    {t('nav.aboutScientificAdvisors')}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/who-we-are#clinical-advisory-board" data-testid="link-about-clinical-advisors">
                    {t('nav.aboutClinicalAdvisors')}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/who-we-are#board-openings" data-testid="link-about-board-openings">
                    {t('nav.aboutBoardOpenings')}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/who-we-are#funders" data-testid="link-about-funders">
                    {t('nav.aboutFunders')}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/who-we-are#partners" data-testid="link-about-partners">
                    {t('nav.aboutPartners')}
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md outline-none"
                data-testid="button-science-menu"
              >
                {t("nav.science")}
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72">
                <DropdownMenuItem asChild>
                  <Link href="/science" data-testid="link-science">{t("sciencePage.overviewLink")}</Link>
                </DropdownMenuItem>
                {scienceSections.map(({ id, labelKey }) => (
                  <DropdownMenuItem key={id} asChild>
                    <a href={`/science#${id}`} data-testid={`link-science-${id}`}>{t(labelKey)}</a>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem asChild>
                  <Link href="/autoresearch" data-testid="link-autoresearch">{t("nav.autoresearch")}</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md outline-none"
                data-testid="button-get-involved-menu"
              >
                {t("nav.getInvolved")}
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <Link href="/get-involved" data-testid="link-get-involved">{t("nav.getInvolved")}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/for-families" data-testid="link-for-families">{t("forFamilies.label")}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href={giving.donateUrl}>{t("nav.donate")}</a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={giving.paths.fundraise} lang="en" data-testid="link-fundraise">{t("fundraisingUpdates.title", { lng: "en" })}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={giving.paths.waysToGive} lang="en" data-testid="link-ways-to-give">{t("fundraisingUpdates.waysLabel", { lng: "en" })}</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="/impact" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-impact">
              {t('nav.impact')}
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md outline-none"
                data-testid="button-events-menu"
              >
                {t('nav.events')}
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <DropdownMenuItem asChild>
                  <Link href="/news-and-events" data-testid="link-events-overview">
                    {t('nav.eventsOverview')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/news-and-events/hope-is-a-practice" data-testid="link-events-hope-practice">
                    {t('nav.eventsHopePractice')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/news-and-events/denver-mini-medopathies-meetup" data-testid="link-events-denver-meetup">
                    {t('nav.eventsDenverMeetup')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/gala" data-testid="link-events-gala">
                    {t('nav.eventsGala')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/symposium" data-testid="link-events-symposium">
                    {t('nav.eventsSymposium')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/news-and-events#newsletter" data-testid="link-events-newsletter">
                    {t('nav.eventsNewsletter')}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/news-and-events#press-room" data-testid="link-events-press-room">
                    {t('nav.eventsPressRoom')}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/news-and-events#stories-and-essays" data-testid="link-events-stories-and-essays">
                    {t('nav.eventsStoriesAndEssays')}
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <a href="/#contact" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-contact">
              {t('nav.contact')}
            </a>
            <LanguageSwitcher />
            <Button 
              variant="destructive" 
              size="sm"
              asChild
              data-testid="button-donate"
            >
              <a href="/#donate">{t('nav.donate')}</a>
            </Button>
          </div>

          <button
            className="xl:hidden p-2 hover-elevate rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          data-testid="mobile-navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-65px)] overflow-y-auto overscroll-contain touch-pan-y border-t border-border bg-background pb-[env(safe-area-inset-bottom)] shadow-lg xl:hidden"
        >
          <div className="px-4 pt-2 pb-4 space-y-2">
            <div className="px-3 py-2" data-testid="mobile-science-menu">
              <p className="mb-1 text-base font-semibold text-foreground">{t("nav.science")}</p>
              <div className="ml-1 space-y-1 border-l border-border pl-3">
                <Link href="/science" className="block rounded-md px-2 py-1.5 text-sm text-foreground hover-elevate" data-testid="link-mobile-science" onClick={() => setMobileMenuOpen(false)}>
                  {t("sciencePage.overviewLink")}
                </Link>
                {scienceSections.map(({ id, labelKey }) => (
                  <a key={id} href={`/science#${id}`} className="block rounded-md px-2 py-1.5 text-sm text-foreground hover-elevate" data-testid={`link-mobile-science-${id}`} onClick={() => setMobileMenuOpen(false)}>
                    {t(labelKey)}
                  </a>
                ))}
                <Link href="/autoresearch" className="block rounded-md px-2 py-1.5 text-sm text-foreground hover-elevate" data-testid="link-mobile-autoresearch" onClick={() => setMobileMenuOpen(false)}>
                  {t("nav.autoresearch")}
                </Link>
              </div>
            </div>
            <div className="px-3 py-2" data-testid="mobile-about-menu">
              <p className="text-base font-semibold text-foreground mb-1">{t('nav.about')}</p>
              <div className="border-l border-border ml-1 pl-3 space-y-1">
                {[
                  ["", "aboutOverview", "overview"],
                  ["#our-story", "aboutStory", "story"],
                  ["#board-of-directors", "aboutBoard", "board"],
                  ["#our-team", "aboutTeam", "team"],
                  ["#scientific-advisory-board", "aboutScientificAdvisors", "scientific-advisors"],
                  ["#clinical-advisory-board", "aboutClinicalAdvisors", "clinical-advisors"],
                  ["#board-openings", "aboutBoardOpenings", "board-openings"],
                  ["#funders", "aboutFunders", "funders"],
                  ["#partners", "aboutPartners", "partners"],
                ].map(([hash, label, testId]) => (
                  <a
                    key={label}
                    href={`/who-we-are${hash}`}
                    className="block px-3 py-2 text-sm font-medium text-muted-foreground hover-elevate rounded-md"
                    data-testid={`link-mobile-about-${testId}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t(`nav.${label}`)}
                  </a>
                ))}
              </div>
            </div>
            <Link 
              href="/get-involved" 
              className="block px-3 py-2 text-base font-medium text-foreground hover-elevate rounded-md" 
              data-testid="link-mobile-get-involved"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.getInvolved')}
            </Link>
            <Link
              href="/for-families"
              className="block px-3 py-2 text-base font-medium text-foreground hover-elevate rounded-md"
              data-testid="link-mobile-for-families"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("forFamilies.label")}
            </Link>
            <Link 
              href="/impact"
              className="block px-3 py-2 text-base font-medium text-foreground hover-elevate rounded-md" 
              data-testid="link-mobile-impact"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.impact')}
            </Link>
            <div className="px-3 py-2" data-testid="mobile-events-menu">
              <p className="text-base font-semibold text-foreground mb-1">{t('nav.events')}</p>
              <div className="border-l border-border ml-1 pl-3 space-y-1">
                <Link
                  href="/news-and-events"
                  className="block px-3 py-2 text-sm font-medium text-muted-foreground hover-elevate rounded-md"
                  data-testid="link-mobile-events-overview"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t('nav.eventsOverview')}
                </Link>
                <Link
                  href="/news-and-events/hope-is-a-practice"
                  className="block px-3 py-2 text-sm font-medium text-muted-foreground hover-elevate rounded-md"
                  data-testid="link-mobile-events-hope-practice"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t('nav.eventsHopePractice')}
                </Link>
                <Link
                  href="/news-and-events/denver-mini-medopathies-meetup"
                  className="block px-3 py-2 text-sm font-medium text-muted-foreground hover-elevate rounded-md"
                  data-testid="link-mobile-events-denver-meetup"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t('nav.eventsDenverMeetup')}
                </Link>
                <Link
                  href="/gala"
                  className="block px-3 py-2 text-sm font-medium text-muted-foreground hover-elevate rounded-md"
                  data-testid="link-mobile-events-gala"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t('nav.eventsGala')}
                </Link>
                <Link
                  href="/symposium"
                  className="block px-3 py-2 text-sm font-medium text-muted-foreground hover-elevate rounded-md"
                  data-testid="link-mobile-events-symposium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t('nav.eventsSymposium')}
                </Link>
                <a
                  href="/news-and-events#newsletter"
                  className="block px-3 py-2 text-sm font-medium text-muted-foreground hover-elevate rounded-md"
                  data-testid="link-mobile-events-newsletter"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t('nav.eventsNewsletter')}
                </a>
                <a
                  href="/news-and-events#press-room"
                  className="block px-3 py-2 text-sm font-medium text-muted-foreground hover-elevate rounded-md"
                  data-testid="link-mobile-events-press-room"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t('nav.eventsPressRoom')}
                </a>
                <a
                  href="/news-and-events#stories-and-essays"
                  className="block px-3 py-2 text-sm font-medium text-muted-foreground hover-elevate rounded-md"
                  data-testid="link-mobile-events-stories-and-essays"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t('nav.eventsStoriesAndEssays')}
                </a>
              </div>
            </div>
            <a 
              href="/#contact" 
              className="block px-3 py-2 text-base font-medium text-foreground hover-elevate rounded-md" 
              data-testid="link-mobile-contact"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.contact')}
            </a>
            <div className="px-3 py-2">
              <LanguageSwitcher />
            </div>
            <Button 
              variant="destructive" 
              className="w-full"
              asChild
              data-testid="button-mobile-donate"
            >
              <a href={giving.donateUrl} onClick={() => setMobileMenuOpen(false)}>{t('nav.donate')}</a>
            </Button>
            <Link href={giving.paths.fundraise} lang="en" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover-elevate" data-testid="link-mobile-fundraise" onClick={() => setMobileMenuOpen(false)}>
              {t("fundraisingUpdates.title", { lng: "en" })}
            </Link>
            <Link href={giving.paths.waysToGive} lang="en" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover-elevate" data-testid="link-mobile-ways-to-give" onClick={() => setMobileMenuOpen(false)}>
              {t("fundraisingUpdates.waysLabel", { lng: "en" })}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
