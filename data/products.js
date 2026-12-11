// The two products, in one place. The homepage, /products, /trial and /sign-in
// read this. Same rules as data/ownerPages.js: what it does for the customer,
// no figures, and nothing sold as live that is not.

export const products = [
  {
    id: "fluids",
    title: "Fluids",
    tag: "For industrial gas plants",
    line: "Runs the plant",
    desc: "Cylinders, sales, filling, the lab, purchasing, dispatch and GST-correct invoicing on one set of live data, across every branch.",
    points: [
      "Every cylinder accounted for: where it is and who has it",
      "Out-of-test cylinders held back before they leave",
      "Rent and refills billed without anyone remembering",
    ],
    href: "/products/fluids",
    trialHref: "/trial/fluids",
    trialPoints: [
      "Your own Fluids, set up as soon as you confirm your email",
      "14 days, one branch, up to 3 users",
      "You need your company email and GSTIN",
    ],
    appUrl: "https://app.pradrava.com",
  },
  {
    id: "accounts",
    title: "Accounts",
    tag: "For any business",
    line: "Keeps the books",
    desc: "Invoices, bills, banking, GST, TDS, payroll and financial statements in one set of books that your chartered accountant can check.",
    points: [
      "Every document posts to the ledger as you save it",
      "GST and TDS worked out from your own documents",
      "Moves in from Tally, Zoho or a spreadsheet",
    ],
    href: "/products/accounts",
    trialHref: "/trial/accounts",
    trialPoints: [
      "Your own set of books, with help bringing your balances in",
      "Tell us about your business in a short form",
      "We set it up and email your sign-in",
    ],
    appUrl: "https://accounts.pradrava.com",
  },
];
