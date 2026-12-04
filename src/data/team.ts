import type { Activity, TeamMember } from './types'

export const team: TeamMember[] = [
  { id: 'u-1', name: 'Dana Whitlock', email: 'demo@ledgerly.test', role: 'Owner', status: 'Active' },
  { id: 'u-2', name: 'Rafael Ortega', email: 'rafael@northlight.example', role: 'Admin', status: 'Active' },
  { id: 'u-3', name: 'Yuki Tanabe', email: 'yuki@northlight.example', role: 'Member', status: 'Active' },
  { id: 'u-4', name: 'Hannah Ellery', email: 'hannah@northlight.example', role: 'Viewer', status: 'Invited' },
]

export const currentUser = team[0]
export const studioName = 'Northlight Studio'

export const activity: Activity[] = [
  { id: 'a-1', who: 'Dana Whitlock', what: 'sent invoice', target: 'LDG-1042 to Lumen Learning', when: '2 hours ago' },
  { id: 'a-2', who: 'Ledgerly', what: 'received payment for', target: 'LDG-1040 from Tidewater Coffee Co.', when: 'Today, 09:14' },
  { id: 'a-3', who: 'Yuki Tanabe', what: 'logged an expense', target: 'Nordic Rail, 128.40', when: 'Yesterday' },
  { id: 'a-4', who: 'Ledgerly', what: 'flagged as overdue', target: 'LDG-1039 for Plume Health', when: 'Yesterday' },
  { id: 'a-5', who: 'Rafael Ortega', what: 'created a draft', target: 'LDG-1041 for Kestrel Bikes', when: '26 Nov' },
  { id: 'a-6', who: 'Dana Whitlock', what: 'added client', target: 'Marlow & Daughters', when: '2 Oct' },
]
