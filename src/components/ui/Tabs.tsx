import { cx } from '../../lib/format'
import './Tabs.css'

export interface TabItem {
  id: string
  label: string
  count?: number
}

export interface TabsProps {
  tabs: TabItem[]
  value: string
  onChange: (id: string) => void
  variant?: 'underline' | 'pill'
}

export function Tabs({ tabs, value, onChange, variant = 'underline' }: TabsProps) {
  return (
    <div className={cx('tabs', `tabs--${variant}`)} role="tablist">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          id={`tab-${t.id}`}
          aria-selected={value === t.id}
          aria-controls={`panel-${t.id}`}
          className={cx('tabs__tab', value === t.id && 'is-active')}
          onClick={() => onChange(t.id)}
        >
          {t.label}
          {t.count !== undefined && <span className="tabs__count">{t.count}</span>}
        </button>
      ))}
    </div>
  )
}
