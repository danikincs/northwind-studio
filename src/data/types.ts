export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue'

export interface Client {
  id: string
  name: string
  contact: string
  email: string
  city: string
  country: string
  since: string
  notes: string
}

export interface LineItem {
  description: string
  qty: number
  rate: number
}

export interface Invoice {
  id: string
  number: string
  clientId: string
  status: InvoiceStatus
  issued: string
  due: string
  items: LineItem[]
  note?: string
}

export interface Expense {
  id: string
  date: string
  vendor: string
  category: 'Software' | 'Travel' | 'Equipment' | 'Meals' | 'Contractors' | 'Office'
  amount: number
  method: string
  billable: boolean
}

export interface TeamMember {
  id: string
  name: string
  email: string
  role: 'Owner' | 'Admin' | 'Member' | 'Viewer'
  status: 'Active' | 'Invited'
}

export interface Activity {
  id: string
  who: string
  what: string
  target: string
  when: string
}

export interface Post {
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readMinutes: number
  body: string[]
}

export interface Plan {
  id: 'solo' | 'studio' | 'agency'
  name: string
  blurb: string
  monthly: number
  yearly: number
  featured?: boolean
  features: string[]
}
