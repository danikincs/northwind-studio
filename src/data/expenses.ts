import type { Expense } from './types'

export const expenses: Expense[] = [
  { id: 'e-01', date: '2026-12-02', vendor: 'Figma', category: 'Software', amount: 45, method: 'Visa 4417', billable: false },
  { id: 'e-02', date: '2026-12-01', vendor: 'Studio rent, Desk 4', category: 'Office', amount: 480, method: 'Transfer', billable: false },
  { id: 'e-03', date: '2026-11-29', vendor: 'Nordic Rail', category: 'Travel', amount: 128.4, method: 'Visa 4417', billable: true },
  { id: 'e-04', date: '2026-11-27', vendor: 'Typefounders Guild', category: 'Software', amount: 320, method: 'Visa 4417', billable: true },
  { id: 'e-05', date: '2026-11-25', vendor: 'Café Mirabelle', category: 'Meals', amount: 36.8, method: 'Cash', billable: false },
  { id: 'e-06', date: '2026-11-22', vendor: 'Priya Venkat, illustration', category: 'Contractors', amount: 1400, method: 'Transfer', billable: true },
  { id: 'e-07', date: '2026-11-20', vendor: 'Apple Store', category: 'Equipment', amount: 649, method: 'Visa 4417', billable: false },
  { id: 'e-08', date: '2026-11-18', vendor: 'Notion', category: 'Software', amount: 16, method: 'Visa 4417', billable: false },
  { id: 'e-09', date: '2026-11-14', vendor: 'Print Works Ltd', category: 'Office', amount: 212.5, method: 'Visa 4417', billable: true },
  { id: 'e-10', date: '2026-11-12', vendor: 'Harbour Taxis', category: 'Travel', amount: 42, method: 'Cash', billable: true },
  { id: 'e-11', date: '2026-11-10', vendor: 'Trattoria Sole', category: 'Meals', amount: 94.2, method: 'Visa 4417', billable: true },
  { id: 'e-12', date: '2026-11-06', vendor: 'Adobe Creative Cloud', category: 'Software', amount: 62.99, method: 'Visa 4417', billable: false },
  { id: 'e-13', date: '2026-11-03', vendor: 'Studio rent, Desk 4', category: 'Office', amount: 480, method: 'Transfer', billable: false },
  { id: 'e-14', date: '2026-10-30', vendor: 'Joaquim Reis, photography', category: 'Contractors', amount: 900, method: 'Transfer', billable: true },
  { id: 'e-15', date: '2026-10-27', vendor: 'Sky Air', category: 'Travel', amount: 312, method: 'Visa 4417', billable: true },
  { id: 'e-16', date: '2026-10-21', vendor: 'Monitor Arm Co.', category: 'Equipment', amount: 119, method: 'Visa 4417', billable: false },
  { id: 'e-17', date: '2026-10-15', vendor: 'Dropbox', category: 'Software', amount: 12, method: 'Visa 4417', billable: false },
  { id: 'e-18', date: '2026-10-09', vendor: 'Café Mirabelle', category: 'Meals', amount: 28.5, method: 'Cash', billable: false },
]
