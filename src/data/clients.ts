import type { Client } from './types'

export const clients: Client[] = [
  { id: 'c-halden', name: 'Halden & Rowe Architects', contact: 'Mira Halden', email: 'mira@haldenrowe.example', city: 'Copenhagen', country: 'Denmark', since: '2024-02-12', notes: 'Pays within 14 days. Prefers invoices in EUR with a PO number on every line.' },
  { id: 'c-tidewater', name: 'Tidewater Coffee Co.', contact: 'Jonas Ibarra', email: 'jonas@tidewater.example', city: 'Portland', country: 'United States', since: '2024-05-03', notes: 'Monthly retainer for packaging and menu design.' },
  { id: 'c-ostrava', name: 'Ostrava Film Fund', contact: 'Petra Novak', email: 'petra@ostravafund.example', city: 'Ostrava', country: 'Czechia', since: '2024-09-18', notes: 'Grant-funded. Invoices need the project code FF-2291.' },
  { id: 'c-plume', name: 'Plume Health', contact: 'Dr. Amara Okafor', email: 'amara@plumehealth.example', city: 'London', country: 'United Kingdom', since: '2025-01-09', notes: 'Slow payer after month end. Send a reminder on day 20.' },
  { id: 'c-saltmarsh', name: 'Saltmarsh Press', contact: 'Eli Brandt', email: 'eli@saltmarsh.example', city: 'Edinburgh', country: 'United Kingdom', since: '2025-03-27', notes: 'Book covers and interior layouts, billed per title.' },
  { id: 'c-kestrel', name: 'Kestrel Bikes', contact: 'Sofia Lindqvist', email: 'sofia@kestrelbikes.example', city: 'Gothenburg', country: 'Sweden', since: '2025-06-14', notes: 'Launch campaign in spring. Wants fixed-price quotes.' },
  { id: 'c-lumen', name: 'Lumen Learning', contact: 'Tariq Haddad', email: 'tariq@lumenlearning.example', city: 'Toronto', country: 'Canada', since: '2025-08-21', notes: 'Course platform redesign, phased across three quarters.' },
  { id: 'c-marlow', name: 'Marlow & Daughters', contact: 'Ines Marlow', email: 'ines@marlowdaughters.example', city: 'Lisbon', country: 'Portugal', since: '2025-10-02', notes: 'Family bakery. Small jobs, always pays by transfer.' },
]

export const clientById = (id: string) => clients.find((c) => c.id === id)
