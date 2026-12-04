import type { Invoice, LineItem } from './types'

/** The product's fixed "today", so every render is the same. */
export const TODAY = '2026-12-04'

const item = (description: string, qty: number, rate: number): LineItem => ({ description, qty, rate })

export const invoices: Invoice[] = [
  { id: 'inv-1042', number: 'LDG-1042', clientId: 'c-lumen', status: 'sent', issued: '2026-11-28', due: '2026-12-12', items: [item('Design system audit', 1, 3200), item('Component library, phase 2', 48, 95)], note: 'Phase 2 of 3. Thank you!' },
  { id: 'inv-1041', number: 'LDG-1041', clientId: 'c-kestrel', status: 'draft', issued: '2026-11-26', due: '2026-12-10', items: [item('Campaign concept workshop', 2, 1100), item('Key visual exploration', 1, 2400)] },
  { id: 'inv-1040', number: 'LDG-1040', clientId: 'c-tidewater', status: 'paid', issued: '2026-11-20', due: '2026-12-04', items: [item('Monthly retainer, November', 1, 2800), item('Seasonal menu print files', 1, 450)] },
  { id: 'inv-1039', number: 'LDG-1039', clientId: 'c-plume', status: 'overdue', issued: '2026-10-30', due: '2026-11-13', items: [item('Patient portal wireframes', 36, 90), item('Usability test synthesis', 1, 1250)], note: 'Second reminder sent on 24 Nov.' },
  { id: 'inv-1038', number: 'LDG-1038', clientId: 'c-halden', status: 'paid', issued: '2026-11-14', due: '2026-11-28', items: [item('Portfolio site design', 1, 5400), item('Photography art direction', 6, 140)] },
  { id: 'inv-1037', number: 'LDG-1037', clientId: 'c-saltmarsh', status: 'sent', issued: '2026-11-12', due: '2026-11-26', items: [item('Cover design: The Salt Road', 1, 1800), item('Interior layout', 1, 2200)] },
  { id: 'inv-1036', number: 'LDG-1036', clientId: 'c-ostrava', status: 'overdue', issued: '2026-10-22', due: '2026-11-05', items: [item('Festival identity, final artwork', 1, 4200), item('Project code FF-2291 admin', 1, 180)] },
  { id: 'inv-1035', number: 'LDG-1035', clientId: 'c-marlow', status: 'paid', issued: '2026-11-04', due: '2026-11-18', items: [item('Bakery menu redesign', 1, 780), item('Window decal artwork', 1, 320)] },
  { id: 'inv-1034', number: 'LDG-1034', clientId: 'c-lumen', status: 'paid', issued: '2026-10-15', due: '2026-10-29', items: [item('Design system audit', 1, 3200), item('Research interviews', 8, 120)] },
  { id: 'inv-1033', number: 'LDG-1033', clientId: 'c-tidewater', status: 'paid', issued: '2026-10-20', due: '2026-11-03', items: [item('Monthly retainer, October', 1, 2800)] },
  { id: 'inv-1032', number: 'LDG-1032', clientId: 'c-halden', status: 'paid', issued: '2026-10-08', due: '2026-10-22', items: [item('Brand guidelines, v2', 1, 3600)] },
  { id: 'inv-1031', number: 'LDG-1031', clientId: 'c-kestrel', status: 'paid', issued: '2026-09-30', due: '2026-10-14', items: [item('Naming and tagline', 1, 1900), item('Logo refinement', 14, 100)] },
  { id: 'inv-1030', number: 'LDG-1030', clientId: 'c-saltmarsh', status: 'paid', issued: '2026-09-18', due: '2026-10-02', items: [item('Cover design: Low Tide Letters', 1, 1600)] },
  { id: 'inv-1029', number: 'LDG-1029', clientId: 'c-plume', status: 'paid', issued: '2026-09-10', due: '2026-09-24', items: [item('Brand refresh workshop', 2, 1400), item('Icon set, 40 icons', 1, 1900)] },
  { id: 'inv-1028', number: 'LDG-1028', clientId: 'c-ostrava', status: 'paid', issued: '2026-09-02', due: '2026-09-16', items: [item('Festival identity, concepts', 1, 3800)] },
  { id: 'inv-1027', number: 'LDG-1027', clientId: 'c-tidewater', status: 'paid', issued: '2026-09-20', due: '2026-10-04', items: [item('Monthly retainer, September', 1, 2800)] },
  { id: 'inv-1026', number: 'LDG-1026', clientId: 'c-marlow', status: 'paid', issued: '2026-08-26', due: '2026-09-09', items: [item('Packaging labels, 6 flavours', 6, 160)] },
  { id: 'inv-1025', number: 'LDG-1025', clientId: 'c-halden', status: 'paid', issued: '2026-08-14', due: '2026-08-28', items: [item('Brand guidelines, v1', 1, 3400), item('Stationery suite', 1, 900)] },
  { id: 'inv-1024', number: 'LDG-1024', clientId: 'c-lumen', status: 'paid', issued: '2026-08-05', due: '2026-08-19', items: [item('Discovery sprint', 1, 4800)] },
  { id: 'inv-1023', number: 'LDG-1023', clientId: 'c-tidewater', status: 'paid', issued: '2026-08-20', due: '2026-09-03', items: [item('Monthly retainer, August', 1, 2800)] },
]

export const invoiceTotal = (inv: Invoice) => inv.items.reduce((sum, i) => sum + i.qty * i.rate, 0)
export const invoiceById = (id: string) => invoices.find((i) => i.id === id)

/** Revenue per month, last 8 months (paid + sent), in whole currency units. */
export const revenueByMonth = [
  { label: 'May', value: 6400 },
  { label: 'Jun', value: 7800 },
  { label: 'Jul', value: 6100 },
  { label: 'Aug', value: 11300 },
  { label: 'Sep', value: 12450 },
  { label: 'Oct', value: 13100 },
  { label: 'Nov', value: 15420 },
  { label: 'Dec', value: 9650 },
]
