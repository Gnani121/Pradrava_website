// Copy for the Accounts page. Same rules as data/ownerPages.js: say what changes
// for the customer, never how it is built, and never sell as live what still
// waits on an outside provider (see `soon`).

export const accountsPage = {
  eyebrow: "Accounts by Pradrava",
  title: "The books of your business,",
  titleAccent: "ready for your CA",
  lead: "Invoices, bills, banking, GST, TDS, payroll and year-end statements in one place. Enter a document once and the books are already up to date.",
  productName: "Accounts",
  questionsTitle: "The accounting work that eats your month",
  questions: [
    { q: "How much do we actually have in the bank?", was: "you wait until someone reconciles the statement.", now: "bank lines are matched to the books, and only the odd ones are left to look at." },
    { q: "Is the GST return ready?", was: "a spreadsheet, rebuilt every month.", now: "GSTR-1 and GSTR-3B are prepared from the documents you already raised." },
    { q: "Can we claim the credit on this bill?", was: "found out after the return is filed.", now: "your supplier bills are matched with GSTR-2B, so missing credit shows up early." },
    { q: "Who owes us, and how late are they?", was: "a list someone keeps by hand.", now: "every unpaid invoice by age, with reminders and a statement to send." },
    { q: "Are salaries and deductions right?", was: "one person knows the sheet.", now: "PF, ESI, professional tax and TDS are worked out in the pay run." },
    { q: "Did we make money this month?", was: "you find out after the year ends.", now: "profit and loss and the balance sheet are there any day you look." },
  ],
  flow: {
    eyebrow: "How it flows",
    title: "Enter it once, and the year end takes care of itself",
    steps: [
      { title: "Raise an invoice or book a bill", desc: "With the right GST, and TDS where it applies." },
      { title: "The books update", desc: "It posts to the ledger as you save it." },
      { title: "Record the payment", desc: "Set against the invoices or bills it settles." },
      { title: "Match the bank", desc: "Import the statement and clear what agrees." },
      { title: "Prepare the returns", desc: "GST and TDS, from what you already entered." },
      { title: "Close the month", desc: "Closed periods stay closed.", hold: "A late entry is refused, not slipped in." },
      { title: "Read the statements", desc: "Profit and loss, balance sheet and cash flow." },
      { title: "Hand over to your CA", desc: "They sign in, question an entry, and see it answered." },
    ],
  },
  areas: {
    eyebrow: "What is inside",
    title: "From the first quotation to the final statements",
    items: [
      { title: "Sales", desc: "Quotations, orders, invoices, credit notes and a private link where customers see what they owe." },
      { title: "Purchases", desc: "Purchase orders, supplier bills and expenses, checked against what you ordered and received." },
      { title: "Banking and cash", desc: "Receipts, payments, reconciliation, post-dated cheques and petty cash." },
      { title: "GST and TDS", desc: "Returns prepared, credit matched, and due dates kept in view." },
      { title: "Payroll", desc: "Attendance, leave, pay runs, payslips, loans and full-and-final settlement." },
      { title: "Stock and counter billing", desc: "Items, godowns and batches, and a billing counter for shops." },
      { title: "Assets, loans and projects", desc: "Depreciation, EMIs, and what each project really earned." },
      { title: "Reports and year end", desc: "Profit and loss, balance sheet, cash flow, notes and income-tax workings." },
    ],
  },
  stops: {
    eyebrow: "Fits your business",
    title: "As simple or as complete as you need",
    items: [
      { big: "Shops and counters", line: "Scan, bill and close the day.", points: ["Cash, UPI and card on one bill", "Schemes, loyalty points and gift vouchers", "Keeps billing when the internet drops"] },
      { big: "Traders and manufacturers", line: "Stock, orders and suppliers in order.", points: ["Stock by godown and by batch", "Freight and duty added to your real cost", "Orders, receipts and bills checked together"] },
      { big: "Services and projects", line: "Bill for the work you did.", points: ["Milestones and time billed", "Retention money tracked until release", "Profit seen project by project"] },
    ],
  },
  reminders: {
    eyebrow: "With Fluids",
    title: "Running a gas plant? The two work as one",
    lead: "Connect Fluids to Accounts on a paid plan and your plant's paperwork reaches the books on its own. Nobody types an invoice twice.",
    items: [
      { title: "Invoices and credit notes", desc: "Raised in Fluids, booked in Accounts with the same GST." },
      { title: "Supplier bills", desc: "Checked at the plant, waiting in the books to be paid." },
      { title: "Customer payments", desc: "Recorded in Fluids, set against the right invoice." },
      { title: "Stock value", desc: "The plant's closing stock, carried into the books." },
      { title: "Machines and cylinders", desc: "Your plant's equipment, ready for the asset register." },
      { title: "Checked on arrival", desc: "If the tax does not add up, the document is held, not booked." },
    ],
  },
  soon: {
    title: "What needs a connection first",
    lead: "These are built, and each needs an account with an outside provider, or a person, before it is done. We would rather you knew now.",
    items: [
      { title: "E-invoice and e-way bill", desc: "Needs a licensed GST provider. Until then you can try the whole flow in test mode." },
      { title: "Filing on the portals", desc: "Accounts prepares your returns. You or your CA file them." },
      { title: "Automatic bank feeds", desc: "Needs an account aggregator. Until then you import the bank statement." },
    ],
  },
  faq: [
    { q: "Is Accounts available now?", a: "Yes. Accounts is live, and you can ask for a free trial with your own company's details." },
    { q: "Do I need Fluids to use Accounts?", a: "No. Accounts works on its own for any Indian business. If you run a gas plant on Fluids, the two connect so your documents are booked without being typed again." },
    { q: "We are on Tally today. Can we move?", a: "Yes. Accounts reads a Tally export, including your ledgers, opening balances, stock items and vouchers, and shows you a preview first. You can also start from Zoho or a spreadsheet." },
    { q: "Does it file our GST returns?", a: "It prepares GSTR-1, GSTR-3B and GSTR-9 from your documents and matches your purchases with GSTR-2B. You or your CA file them on the portal." },
    { q: "Can our CA work in it?", a: "Yes. Your CA can have their own sign-in, see what their role allows, raise questions on any entry, and choose how the books treat the points where companies differ." },
    { q: "We are small. Is it too much for us?", a: "You start simple. Tell it what your business does and it shows only the screens you need. Switch on more when you want them." },
    { q: "Can staff use it in Hindi?", a: "Yes. Each person can choose English or Hindi for the menus and screens." },
    { q: "What does it cost?", a: "We price Accounts by written quote, once we know your branches and users." },
    { q: "Do we have to install anything?", a: "No. It runs in the browser." },
  ],
  cta: {
    title: "Try Accounts with your own company",
    text: "Ask for a free trial. We set up your company, help you bring your balances across, and email your sign-in.",
  },
};
