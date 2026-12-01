import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { giving } from "@/config/giving";

export default function ClassyDonation() {
  const { t } = useTranslation();

  useEffect(() => {
    const scriptId = "classy-donation-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://giving.gofundme.com/embedded/api/checkout/sdk/js/70982";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section id="donate" className="py-16 sm:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4" data-testid="text-donate-title">
            {t('donate.title')}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t('donate.subtitle')}
          </p>
          <p lang="en" className="mt-4 text-sm text-muted-foreground">
            {t("fundraisingUpdates.donatePrompt", { lng: "en" })}{" "}
            <Link href={giving.paths.fundraise} className="font-semibold text-primary underline underline-offset-4">
              {t("fundraisingUpdates.donateAction", { lng: "en" })}
            </Link>
          </p>
        </div>

        <div className="max-w-2xl mx-auto" data-testid="donation-form">
          <div
            id="GawfU8SxTQR56_jOBk7A9"
            {...({ classy: "743443" } as any)}
          />
        </div>
      </div>
    </section>
  );
}
