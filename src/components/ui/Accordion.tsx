import { useState } from 'react'
import { cx } from '../../lib/format'
import { Icon } from './Icon'
import './Accordion.css'

export interface AccordionProps {
  items: { q: string; a: string }[]
}

export function Accordion({ items }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="accordion">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q} className={cx('accordion__item', isOpen && 'is-open')}>
            <h3>
              <button type="button" className="accordion__trigger" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                {it.q}
                <Icon name="plus" size={22} className="accordion__icon" />
              </button>
            </h3>
            {isOpen && <p className="accordion__panel">{it.a}</p>}
          </div>
        )
      })}
    </div>
  )
}
