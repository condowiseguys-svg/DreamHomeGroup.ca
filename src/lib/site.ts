/**
 * Business details used across the site. Keep phone, address and email here so every page
 * says the same thing (Google compares them with the Google Business Profile).
 */
export const site = {
  name: "DreamHomeGroup.ca",
  fullName: "DreamHomeGroup.ca – Real Property Solutions",
  domain: "dreamhomegroup.ca",
  url: "https://dreamhomegroup.ca",
  phone: "(250) 860-4400",
  phoneHref: "tel:+12508604400",
  email: "DreamHomeCanada@gmail.com",
  /** Mailing address only: there is no walk-in office. Written the same way as on Google. */
  mailingAddress: {
    street: "9-3151 Lakeshore Road, #199",
    city: "Kelowna",
    region: "BC",
    postalCode: "V1W 3S9",
  },
  hours: "Monday to Friday, 9 am to 5 pm. Saturday by appointment.",
  since: 2000,
};

export const addressLine = `${site.mailingAddress.street}, ${site.mailingAddress.city}, ${site.mailingAddress.region} ${site.mailingAddress.postalCode}`;

export const condoWiseGuys = {
  name: "Condo Wise Guys",
  url: "https://condowiseguys.com",
  tagline: "BC strata document reviews, in plain English",
  standardPrice: 149,
  expertPrice: 349,
};

/** Link to condowiseguys.com tagged with where it came from, so Brian can see which links work. */
export function cwgLink(placement: string, path = "/") {
  return `${condoWiseGuys.url}${path}?utm_source=dreamhomegroup&utm_medium=referral&utm_campaign=${encodeURIComponent(placement)}`;
}

/** Same facts as condowiseguys.com's About page (from Brian's qualifications sheet, Nov 2026). */
export const founder = {
  name: "Brian A. Hill",
  designations: "B.Comm., DAR, DRP, CRP",
  summary: "An appraiser since 1986 and a reserve planner since 2012, with DAR, DRP and CRP designations.",
  designationsHeld: [
    { name: "DAR, Designated Appraiser Residential", from: "Canadian National Association of Real Estate Appraisers (CNAREA), 2012" },
    { name: "DRP, Designated Reserve Planner", from: "Canadian National Association of Real Estate Appraisers (CNAREA), 2012" },
    { name: "CRP, Certified Reserve Planner", from: "Real Estate Institute of Canada (REIC)" },
  ],
  education: [
    "B.Comm. (Finance), University of Saskatchewan, 1986",
    "CRA, Canadian Residential Appraiser, UBC Sauder, 1995",
    "Canadian Securities Course (CSC), Canadian Securities Institute, 1983",
  ],
  current: [
    "President, DreamHomeGroup.ca – Real Property Solutions",
    "President, Associated Reserve Planners of Canada Inc., 2013 to present",
    "Reseller of reserve fund analysis software, 2012 to present",
    "Standards Committee member, International Capital Budgeting Institute, 2015 to present",
    "Board member, International Capital Budgeting Institute",
    "Director of IT, West Kelowna Yacht Club: elected November 30, 2026, for a two-year term",
  ],
  past: [
    "Instructor, DRP program, Canadian National Association of Real Estate Appraisers, 2012 to 2015",
    "President, Associated Appraisal Co., 1990 to 2001",
    "Appraiser, The Appraisal Group, 1986 to 1990",
    "Appraiser, CMHC, 1986",
    "Investment advisor, Investors Group, 1985 to 1986",
  ],
};

export const services = [
  {
    slug: "depreciation-reports",
    title: "Depreciation reports",
    also: "Reserve fund studies",
    summary:
      "Long-term repair and replacement plans for BC strata corporations, with funding plans your council can actually adopt.",
  },
  {
    slug: "appraisals#replacement-cost",
    title: "Replacement cost appraisals",
    also: "Insurance appraisals",
    summary:
      "Replacement cost estimates so your strata or home is insured for what it would really cost to rebuild.",
  },
  {
    slug: "appraisals#market-value",
    title: "Market value appraisals",
    also: "Residential",
    summary:
      "Independent market value appraisals for mortgage lending, family property settlement and estates.",
  },
];

/**
 * Client testimonials. Left empty until Brian sends the exact wording from the old site:
 * never paraphrase or invent a client's words. The section hides itself while this is empty.
 */
export const testimonials: { quote: string; name: string; role?: string }[] = [];

/**
 * Downloads for strata councils. Put each PDF in public/downloads/ with exactly this file name;
 * a download only appears on the site once its file is there.
 */
export const downloads: { title: string; file: string; source?: string }[] = [
  { title: "End of the Under-Funded Strata", file: "end-of-the-under-funded-strata.pdf" },
  { title: "Reserve Fund Guide", file: "reserve-fund-guide.pdf" },
  { title: "Strata Budget", file: "strata-budget.pdf" },
  { title: "Division of Repair Duties in a Strata", file: "division-of-repair-duties.pdf" },
  { title: "Depreciation Reports", file: "choa-depreciation-reports.pdf", source: "CHOA" },
  { title: "Risk of Deferring Repairs", file: "risk-of-deferring-repairs.pdf", source: "CHOA" },
  { title: "Depreciation Reports and Capital Reserve Fund Studies", file: "cci-depreciation-reports.pdf", source: "CCI" },
  { title: "Reducing Energy Use in Multi-Unit Residential Buildings", file: "maintenance-matters-energy.pdf" },
  { title: "Guidelines for Life Cycle Cost Analysis", file: "stanford-life-cycle-guideline.pdf", source: "Stanford University" },
  { title: "Septic Systems", file: "septic-systems.pdf", source: "Environment Canada" },
];
