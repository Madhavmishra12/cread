export const site = {
  name: "Credad Capital",
  url: "https://credad.in",
  tagline: "Your aspirations. Our expertise.",
  phone: "+919811436183",
  phoneDisplay: "+91 98114 36183",
  email: "contactus@credad.in",
  whatsapp: "919811436183",
};

export const img = (id: string, w = 1920) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/** All photos are from Unsplash; descriptions verified from their listings. */
export const photos = {
  heroApartments: "1793027517875-5b00012eb641", // High-rise apartments, Nerul, Navi Mumbai
  seaLink: "1569758267239-d08deb78bb1a", // Bandra–Worli Sea Link toward Mumbai skyline
  cityHousing: "1768822854434-c7cefc3b494a", // Cityscape with skyscrapers and dense housing
  keysEntrance: "1741156386380-0236c72eb6f9", // Holding house keys in front of the entrance
  keysMiniHouses: "1759428679273-11d914866394", // Hand holding keys over miniature houses
  modernHouse: "1494526585095-c41746248156", // Modern house, lit doorway, evening sky
  livingRoom: "1787390629829-abb32b3025c5", // Living room with beige sofas
  meeting: "1758518730037-a16581a040e8", // Professionals in a meeting around a table
  signing: "1562564055-71e051d33c19", // Signing documents
  highRise: "1549499090-c9203d2b20ad", // White high-rise building
  laptopMeeting: "1714974528703-e5ad41abc259", // Man and woman at a table with a laptop
};

export const loanTypes = ["Home loan", "Loan against property", "Balance transfer"] as const;
export type LoanType = (typeof loanTypes)[number];

export type Product = {
  slug: string;
  type: LoanType;
  title: string;
  short: string;
  intro: string;
  photo: string;
  points: string[];
  features: { t: string; b: string }[];
  suitedFor: string[];
  calculator: "emi" | "elig" | "bt";
  faqs: [string, string][];
};

export const products: Product[] = [
  {
    slug: "home-loan",
    type: "Home loan",
    title: "Home loans",
    short: "Explore financing for your new home or residential property purchase.",
    intro:
      "Buying a home is one of the biggest financial decisions you will make. We help you understand your eligibility, compare lender options and prepare your application with confidence.",
    photo: photos.keysEntrance,
    points: ["Eligibility guidance", "Lender options compared", "Help with paperwork"],
    features: [
      { t: "Know your budget", b: "Understand how much you may be eligible to borrow before you start house-hunting." },
      { t: "Compare lender options", b: "Explore offerings from our housing finance partners in one conversation." },
      { t: "Documentation support", b: "Get a clear checklist and help organising your file for the lender." },
      { t: "Assistance to disbursement", b: "Support through lender processing, from application to disbursement." },
    ],
    suitedFor: [
      "First-time home buyers",
      "Buyers of a new or resale residential property",
      "Salaried and self-employed applicants",
      "Families upgrading to a larger home",
    ],
    calculator: "emi",
    faqs: [
      ["How much home loan can I get?", "It depends mainly on your income, existing EMIs, credit history, age and the property value. Use our eligibility calculator for a rough guide; the lender makes the final decision."],
      ["What tenure should I choose?", "A longer tenure lowers your EMI but increases total interest paid. Use the EMI calculator to compare tenures before deciding."],
      ["Can I apply with a co-applicant?", "Many lenders allow co-applicants, which can improve eligibility. Requirements vary by lender, and an advisor can explain the options."],
    ],
  },
  {
    slug: "loan-against-property",
    type: "Loan against property",
    title: "Loan against property",
    short: "Explore secured financing against eligible property for your financial needs.",
    intro:
      "Your property can help you meet larger financial needs. We help you explore secured financing against eligible residential or commercial property and guide you through the lender’s requirements.",
    photo: photos.modernHouse,
    points: ["Unlock property value", "Secured financing", "Property document support"],
    features: [
      { t: "Unlock property value", b: "Explore financing secured against property you own." },
      { t: "Understand eligibility", b: "Learn how lenders assess income, property value and documentation." },
      { t: "Property paperwork", b: "Guidance on title, approval and ownership documents the lender may ask for." },
      { t: "End-to-end assistance", b: "Support from your first enquiry through lender processing." },
    ],
    suitedFor: [
      "Business owners and self-employed professionals",
      "Salaried individuals who own property",
      "Those planning major expenses",
      "Owners of eligible residential or commercial property",
    ],
    calculator: "emi",
    faqs: [
      ["Which properties are eligible?", "Eligibility depends on each lender’s policy and typically considers the property type, location, title and approvals. An advisor can help you check before you apply."],
      ["Can I continue to use my property?", "Generally yes. The property is mortgaged to the lender as security, but you continue to own and use it, subject to the loan terms."],
      ["How is the loan amount decided?", "Lenders consider the property’s value, your repayment capacity and their own policies."],
    ],
  },
  {
    slug: "balance-transfer",
    type: "Balance transfer",
    title: "Home loan balance transfer",
    short: "Evaluate whether transferring your existing home loan could reduce borrowing costs.",
    intro:
      "If you already have a home loan, moving it to another lender could lower your interest cost. We help you evaluate whether a transfer makes sense, taking the rate difference and charges into account.",
    photo: photos.keysMiniHouses,
    points: ["Compare your current rate", "Estimate savings", "Transfer process support"],
    features: [
      { t: "Compare your rate", b: "See how your current interest rate compares with available options." },
      { t: "Estimate real savings", b: "Weigh potential interest savings against processing and transfer charges." },
      { t: "Paperwork support", b: "Guidance on statements, letters and documents needed for the transfer." },
      { t: "Smooth handover", b: "Assistance through the new lender’s processing until the transfer completes." },
    ],
    suitedFor: [
      "Existing home loan borrowers",
      "Borrowers paying a higher rate than currently available",
      "Those with a good repayment track record",
      "Borrowers with significant tenure remaining",
    ],
    calculator: "bt",
    faqs: [
      ["When is a balance transfer worth it?", "Usually when the rate difference is meaningful and a large part of your tenure remains. Charges for the transfer should be compared with the expected savings."],
      ["What documents are needed?", "Typically your KYC, income proof, loan account statement, a list of property documents held by the current lender, and the property papers. Requirements vary by lender."],
      ["Does a transfer affect my credit score?", "A new loan application leads to a credit enquiry. An advisor can explain what to expect."],
    ],
  },
];

export const nav = [
  { href: "/calculators", label: "Calculators" },
  { href: "/about", label: "About us" },
  { href: "/#faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
