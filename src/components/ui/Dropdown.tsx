import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '../../lib/format'
import { Icon, type IconName } from './Icon'
import './Dropdown.css'

export interface DropdownItem {
  label: string
  icon?: IconName
  onSelect: () => void
  tone?: 'default' | 'danger'
  disabled?: boolean
}

export interface DropdownProps {
  trigger: (props: { open: boolean; toggle: () => void }) => ReactNode
  items: (DropdownItem | 'separator')[]
  header?: ReactNode
  align?: 'start' | 'end'
}

export function Dropdown({ trigger, items, header, align = 'end' }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="dropdown" ref={root}>
      {trigger({ open, toggle: () => setOpen((o) => !o) })}
      {open && (
        <div className={cx('dropdown__menu', `dropdown__menu--${align}`)} role="menu">
          {header && <div className="dropdown__header">{header}</div>}
          {items.map((item, i) =>
            item === 'separator' ? (
              <hr key={i} className="dropdown__sep" />
            ) : (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={cx('dropdown__item', item.tone === 'danger' && 'is-danger')}
                onClick={() => {
                  setOpen(false)
                  item.onSelect()
                }}
              >
                {item.icon && <Icon name={item.icon} size={18} />}
                {item.label}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  )
}
