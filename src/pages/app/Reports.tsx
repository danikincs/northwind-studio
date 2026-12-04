import { useState } from 'react'
import { Button, Card, EmptyState } from '../../components/ui'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/app/AppLayout.css'

/** Reports always fails to load: it exists to show the product's error state. */
export function Reports() {
  useDocumentTitle('Reports')
  const [retrying, setRetrying] = useState(false)
  const [attempts, setAttempts] = useState(1)
  const retry = () => {
    setRetrying(true)
    setTimeout(() => {
      setRetrying(false)
      setAttempts((a) => a + 1)
    }, 1100)
  }
  return (
    <>
      <div className="page-title">
        <div>
          <h1>Reports</h1>
          <p>Profit and loss, tax summary and client revenue.</p>
        </div>
        <Button variant="secondary" icon="download" disabled>
          Export
        </Button>
      </div>
      <Card>
        <EmptyState
          tone="error"
          title="We couldn’t load your reports"
          body={`Something went wrong on our side while building the numbers (attempt ${attempts}). Your data is safe. Try again in a moment.`}
          action={
            <>
              <Button onClick={retry} loading={retrying} icon="chart">
                Retry
              </Button>
              <Button variant="ghost" to="/contact">
                Contact support
              </Button>
            </>
          }
        />
      </Card>
    </>
  )
}
