/** Empty values keep unconfirmed giving methods hidden. Never guess transfer instructions. */
export const giving = {
  donateUrl: "/#donate",
  fundraisingContactEmail: "amy@med13.org",
  storytellingEmail: "storytelling@med13.org",
  shareYourStoryFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdUyQYZiOEHNsuywUdwtFFsM1-3bV2AZv1OtjsRYRfMltaSoA/viewform",
  getInvolvedFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdzVkyxH26LvXwsnALCLAQrRBHq18_i6kXxpVAEnOPOGR99EQ/viewform",
  fiscalSponsorLegalName: "Rare Village Foundation",
  fiscalSponsorEin: "83-4699994",
  fundraiserRegistrationFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScHhSTI3ysQpqIsYNqISkbak5A-aI4kN8yLfDgij3Sqwge5bQ/viewform",
  giftCoordinationFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSf3G9LXMDoLLLZDO-Zbj2EjayYSYXtrvULM0mIBTkCwDM4raA/viewform",
  givebutterMed13CampaignUrl: "",
  checkInstructions: "",
  dafInstructions: "",
  stockInstructions: "",
  employerMatchInstructions: "",
  guidelinesApproved: false,
  paths: {
    fundraise: "/fundraise",
    impact: "/impact",
    starOfMonth: "/#star-of-the-month",
    waysToGive: "/ways-to-give",
    employerMatching: "/ways-to-give#employer-matching",
  },
};

export const fundraisingEmailHref = () => `mailto:${giving.fundraisingContactEmail}`;

export const giftCoordinationAction = () => ({
  href: giving.giftCoordinationFormUrl || fundraisingEmailHref(),
  external: Boolean(giving.giftCoordinationFormUrl),
});
