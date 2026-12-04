import { Badge } from '../ui'
import type { InvoiceStatus } from '../../data/types'

const tone = { draft: 'neutral', sent: 'info', paid: 'success', overdue: 'danger' } as const
const label = { draft: 'Draft', sent: 'Sent', paid: 'Paid', overdue: 'Overdue' } as const

export function StatusBadge({ status }: { status: InvoiceStatus }) {
  return (
    <Badge tone={tone[status]} dot>
      {label[status]}
    </Badge>
  )
}
