import type { Post } from './types'

export const posts: Post[] = [
  {
    slug: 'getting-paid-faster',
    title: 'Seven small habits that get you paid faster',
    excerpt: 'Late payment is rarely about money. It is about friction. Here is how studios we work with removed it.',
    category: 'Cash flow',
    author: 'Dana Whitlock',
    date: '2026-11-18',
    readMinutes: 6,
    body: [
      'Most late invoices are not late because the client cannot pay. They are late because paying is slightly annoying, and slightly annoying things slide to next week.',
      'Send the invoice the day the work is accepted, not at month end. The sooner the invoice arrives, the closer the memory of the value you delivered.',
      'Put the amount, the due date and a single way to pay in the first line of the email. Everything else is a footnote.',
      'Agree on payment terms before the project starts and repeat them on the invoice. Fourteen days beats thirty, and almost nobody pushes back when it is written down early.',
      'Finally, remind early and kindly. A reminder three days before the due date reads as helpful. A reminder three weeks after reads as a complaint.',
    ],
  },
  {
    slug: 'pricing-a-fixed-fee',
    title: 'How to price a fixed-fee project without losing your weekend',
    excerpt: 'A worked example of turning a vague brief into a fee you can defend, with a buffer you will not feel guilty about.',
    category: 'Pricing',
    author: 'Rafael Ortega',
    date: '2026-11-04',
    readMinutes: 8,
    body: [
      'Fixed fees feel risky because they hide the work behind one number. The trick is to price the unknowns on purpose.',
      'Start by listing every deliverable and estimating hours at the low, likely and high ends. Use the likely number for the fee, and the high number to decide how much scope you will protect.',
      'Add a revision allowance and write it down: two rounds, then hourly. Clients rarely use all of them, and when they do, the rule is already agreed.',
      'Keep a record of actual hours against the estimate. After five projects you will have a better pricing tool than any template.',
    ],
  },
  {
    slug: 'expense-categories',
    title: 'The only six expense categories a studio needs',
    excerpt: 'Dozens of categories make bookkeeping worse. Start with six and add only when your accountant asks.',
    category: 'Bookkeeping',
    author: 'Yuki Tanabe',
    date: '2026-10-21',
    readMinutes: 4,
    body: [
      'Software, travel, equipment, meals, contractors and office. That is enough for almost every small studio we have met.',
      'The value of a category is the decision it helps you make, not the detail it records. If you never look at a category, merge it.',
      'Mark an expense billable at the moment you log it. Remembering at invoice time is how money gets left on the table.',
    ],
  },
  {
    slug: 'year-end-checklist',
    title: 'A calm year-end checklist for freelancers',
    excerpt: 'Ten things to do in December so January starts with a clean desk and an honest picture of the year.',
    category: 'Guides',
    author: 'Dana Whitlock',
    date: '2026-10-02',
    readMinutes: 5,
    body: [
      'Chase every open invoice before the holidays. Clients close their books too, and a payment that misses December often lands in March.',
      'Export a full year of invoices and expenses, check the totals against your bank, and flag anything that does not match.',
      'Decide your rates for next year now, while you remember how much work this year really took. Tell existing clients in January with a month of notice.',
    ],
  },
  {
    slug: 'client-onboarding',
    title: 'Onboarding a client in one afternoon',
    excerpt: 'A tiny, repeatable setup that makes the first invoice the easiest one you will ever send.',
    category: 'Process',
    author: 'Rafael Ortega',
    date: '2026-09-15',
    readMinutes: 5,
    body: [
      'Collect the billing contact, the legal name, the tax number and the purchase order rule before any work begins. Put them on the client record, not in an email thread.',
      'Send a one-page agreement with the payment terms, the revision allowance and the invoice schedule.',
      'Create the first invoice as a draft immediately. When the milestone lands, it is a single click.',
    ],
  },
  {
    slug: 'why-we-built-ledgerly',
    title: 'Why we built Ledgerly',
    excerpt: 'We ran a design studio for eleven years and never found finance software that did not feel like a tax form.',
    category: 'Company',
    author: 'Dana Whitlock',
    date: '2026-08-30',
    readMinutes: 3,
    body: [
      'Ledgerly started as a spreadsheet on a shared drive. By year three the spreadsheet had opinions about us.',
      'We wanted a tool that looked like the work we make for clients: considered, calm, and a little bit warm.',
      'This is our first public year. We are still small, and we answer every email.',
    ],
  },
]

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug)
