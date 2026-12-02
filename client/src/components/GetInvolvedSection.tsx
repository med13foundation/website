import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FlaskConical, Users2, HandHeart, Heart, Plane, ArrowRight, Megaphone } from "lucide-react";
import communityBackground from "@assets/generated_images/Community_connection_collaboration_background_7ad860da.webp";
import { useTranslation } from "react-i18next";
import { VOLUNTEER_FORM_URL } from "@/lib/links";
import { Link } from "wouter";
import { giving } from "@/config/giving";

export default function GetInvolvedSection({ donationHref = "#donate" }: { donationHref?: string }) {
  const { t } = useTranslation();

  const pathways = [
    {
      icon: FlaskConical,
      titleKey: "forFamilies.label",
      descKey: "forFamilies.teaser",
      actionKey: "forFamilies.exploreAction",
      testId: "research",
      email: "research@med13.org",
      internalUrl: "/for-families"
    },
    {
      icon: Users2,
      titleKey: "getInvolved.boardTitle",
      descKey: "getInvolved.boardDesc",
      actionKey: "getInvolved.contactUs",
      testId: "board",
      email: "research@med13.org"
    },
    {
      icon: HandHeart,
      titleKey: "getInvolved.volunteerTitle",
      descKey: "getInvolved.volunteerDesc",
      actionKey: "getInvolved.volunteerAction",
      testId: "volunteer",
      email: "research@med13.org",
      formUrl: VOLUNTEER_FORM_URL
    },
    {
      icon: Heart,
      titleKey: "getInvolved.donateTitle",
      descKey: "getInvolved.donateDesc",
      actionKey: "getInvolved.makeDonation",
      testId: "donate",
      isDonation: true
    },
    {
      icon: Megaphone,
      titleKey: "fundraisingUpdates.title",
      descKey: giving.givebutterMed13CampaignUrl ? "fundraisingUpdates.cardBody" : "fundraisingUpdates.cardBodyWithoutCampaign",
      actionKey: "fundraisingUpdates.action",
      testId: "fundraise",
      internalUrl: giving.paths.fundraise,
      english: true,
    }
  ];

  return (
    <section id="get-involved" className="relative py-16 sm:py-24 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${communityBackground})` }}
      />
      
      {/* Light Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/95 via-background/92 to-muted/95" />
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4" data-testid="text-get-involved-title">
            {t('getInvolved.title')}
          </h2>
          <p className="text-lg text-muted-foreground">
            <span lang="en">{t('getInvolved.subtitle', { lng: "en" })}</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pathways.map((pathway, index) => {
            const Icon = pathway.icon;
            return (
              <Card key={index} lang={pathway.english ? "en" : undefined} id={pathway.testId === "research" ? "research-cohort" : undefined} className="flex flex-col bg-card/95 backdrop-blur-sm scroll-mt-24" data-testid={`card-${pathway.testId}`}>
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-heading">{t(pathway.titleKey, pathway.english ? { lng: "en" } : {})}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <CardDescription className="text-sm mb-6 flex-1">
                    {t(pathway.descKey, pathway.english ? { lng: "en" } : {})}
                  </CardDescription>
                  {pathway.isDonation ? (
                    <Button 
                      variant="default" 
                      className="w-full"
                      asChild
                      data-testid={`button-${pathway.testId}`}
                    >
                      <a href={donationHref} {...(donationHref.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{t(pathway.actionKey)}</a>
                    </Button>
                  ) : pathway.internalUrl ? (
                    <Button variant="default" className="w-full" asChild data-testid={`button-${pathway.testId}`}>
                      <Link href={pathway.internalUrl}>{t(pathway.actionKey, pathway.english ? { lng: "en" } : {})}</Link>
                    </Button>
                  ) : pathway.formUrl ? (
                    <Button
                      variant="default"
                      className="w-full"
                      asChild
                      data-testid={`button-${pathway.testId}`}
                    >
                      <a
                        href={pathway.formUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t(pathway.actionKey)}
                      </a>
                    </Button>
                  ) : pathway.email ? (
                    <div className="text-center" data-testid={`button-${pathway.testId}`}>
                      <p className="text-sm text-muted-foreground mb-2">{t(pathway.actionKey)}</p>
                      <p className="font-semibold text-primary">{pathway.email}</p>
                    </div>
                  ) : (
                    <Button 
                      variant="outline" 
                      className="w-full"
                      asChild
                      data-testid={`button-${pathway.testId}`}
                    >
                      <a href="#contact">{t(pathway.actionKey)}</a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-8 flex flex-col gap-5 rounded-xl border border-primary/15 bg-card/95 p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <Plane className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-primary">{t("getInvolved.otherWaysTitle")}</h3>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{t("getInvolved.otherWaysDesc")}</p>
            </div>
          </div>
          <Button variant="outline" className="shrink-0 self-start sm:self-auto" asChild>
            <Link href="/ways-to-give">{t("getInvolved.otherWaysAction")} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
