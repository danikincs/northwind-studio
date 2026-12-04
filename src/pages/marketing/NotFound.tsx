import { Button, EmptyState } from '../../components/ui'
import { useDocumentTitle } from '../../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <div className="container" style={{ paddingBlock: 'var(--space-8)' }}>
      <EmptyState title="That page has gone missing" body="The link may be old, or typed wrong. Let us get you somewhere useful." action={<Button to="/">Back home</Button>} />
    </div>
  )
}
