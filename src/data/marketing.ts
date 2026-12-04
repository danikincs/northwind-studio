import type { Plan } from './types'

export const plans: Plan[] = [
  { id: 'solo', name: 'Solo', blurb: 'For one person sending a few invoices a month.', monthly: 12, yearly: 9, features: ['Unlimited invoices', '10 active clients', 'Expense tracking', 'PDF export', 'Email support'] },
  { id: 'studio', name: 'Studio', blurb: 'For small teams who bill together.', monthly: 29, yearly: 24, featured: true, features: ['Everything in Solo', 'Up to 5 team members', 'Unlimited clients', 'Recurring invoices', 'Payment reminders', 'Reports and exports'] },
  { id: 'agency', name: 'Agency', blurb: 'For larger shops with approvals and many clients.', monthly: 79, yearly: 65, features: ['Everything in Studio', 'Up to 25 team members', 'Approval workflows', 'Multi-currency', 'Audit log', 'Priority support'] },
]

export const comparison: { feature: string; solo: string | boolean; studio: string | boolean; agency: string | boolean }[] = [
  { feature: 'Invoices', solo: 'Unlimited', studio: 'Unlimited', agency: 'Unlimited' },
  { feature: 'Clients', solo: '10', studio: 'Unlimited', agency: 'Unlimited' },
  { feature: 'Team members', solo: '1', studio: '5', agency: '25' },
  { feature: 'Expense tracking', solo: true, studio: true, agency: true },
  { feature: 'Recurring invoices', solo: false, studio: true, agency: true },
  { feature: 'Payment reminders', solo: false, studio: true, agency: true },
  { feature: 'Multi-currency', solo: false, studio: false, agency: true },
  { feature: 'Approval workflows', solo: false, studio: false, agency: true },
  { feature: 'Audit log', solo: false, studio: false, agency: true },
  { feature: 'Support', solo: 'Email', studio: 'Email', agency: 'Priority' },
]

export const faqs = [
  { q: 'Do I need an accountant to use Ledgerly?', a: 'No. Ledgerly is built for people who send invoices and keep receipts, not for bookkeepers. You can export everything for your accountant at the end of the quarter.' },
  { q: 'Can I invoice in other currencies?', a: 'Agency plans support multi-currency. On Solo and Studio you pick one currency per workspace.' },
  { q: 'What happens when a client pays late?', a: 'Ledgerly marks the invoice overdue the day after the due date and, on Studio and Agency, sends a polite reminder you can edit.' },
  { q: 'Is my data safe?', a: 'Your data is encrypted at rest and in transit, backed up nightly, and exportable whenever you like.' },
  { q: 'Can I cancel any time?', a: 'Yes. Cancel from Settings and keep read-only access to your records for 90 days.' },
]

export const features = [
  { icon: 'invoice', title: 'Invoices that look like you', body: 'Send crisp, branded invoices in under a minute. Reuse line items, add notes, and let clients pay online.' },
  { icon: 'receipt', title: 'Expenses without the shoebox', body: 'Snap a receipt, pick a category, mark it billable. Ledgerly keeps the paper trail tidy.' },
  { icon: 'bell', title: 'Gentle payment reminders', body: 'Late invoices get a friendly nudge on the schedule you choose. You stay out of the awkward conversation.' },
  { icon: 'chart', title: 'Know where you stand', body: 'See what is owed, what is coming and what you spent, month by month, without a spreadsheet.' },
  { icon: 'team', title: 'Built for small teams', body: 'Invite collaborators with roles that make sense. Owners see everything; viewers see only what you share.' },
  { icon: 'lock', title: 'Quietly secure', body: 'Encrypted, backed up, and exportable. Your books are yours.' },
] as const

export const testimonials = [
  { quote: 'We went from chasing invoices on Fridays to not thinking about them at all. Ledgerly is the first finance tool our designers actually like opening.', name: 'Mira Halden', role: 'Partner, Halden & Rowe Architects' },
  { quote: 'The reminders alone paid for the year. Clients pay faster when the email sounds like a person wrote it.', name: 'Jonas Ibarra', role: 'Founder, Tidewater Coffee Co.' },
]

export const logos = ['Halden & Rowe', 'Tidewater', 'Ostrava Film Fund', 'Plume', 'Saltmarsh Press', 'Kestrel']
