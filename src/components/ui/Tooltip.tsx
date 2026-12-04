import { useId, type ReactNode } from 'react'
import './Tooltip.css'

export interface TooltipProps {
  content: string
  side?: 'top' | 'bottom'
  children: ReactNode
}

export function Tooltip({ content, side = 'top', children }: TooltipProps) {
  const id = useId()
  return (
    <span className="tooltip" aria-describedby={id}>
      {children}
      <span role="tooltip" id={id} className={`tooltip__bubble tooltip__bubble--${side}`}>
        {content}
      </span>
    </span>
  )
}
