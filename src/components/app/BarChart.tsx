import { money } from '../../lib/format'
import './BarChart.css'

export interface BarChartProps {
  data: { label: string; value: number }[]
  highlightLast?: boolean
}

/** A small, dependency-free SVG bar chart. All colors come from tokens via CSS. */
export function BarChart({ data, highlightLast = true }: BarChartProps) {
  const W = 560
  const H = 240
  const pad = { top: 16, right: 8, bottom: 28, left: 44 }
  const max = Math.ceil(Math.max(...data.map((d) => d.value)) / 5000) * 5000
  const innerW = W - pad.left - pad.right
  const innerH = H - pad.top - pad.bottom
  const step = innerW / data.length
  const barW = step * 0.56
  const ticks = [0, 0.5, 1].map((t) => t * max)
  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Revenue by month">
      {ticks.map((t) => {
        const y = pad.top + innerH - (t / max) * innerH
        return (
          <g key={t}>
            <line className="chart__grid" x1={pad.left} x2={W - pad.right} y1={y} y2={y} />
            <text className="chart__axis" x={pad.left - 8} y={y + 4} textAnchor="end">
              {t >= 1000 ? `${t / 1000}k` : t}
            </text>
          </g>
        )
      })}
      {data.map((d, i) => {
        const h = (d.value / max) * innerH
        const x = pad.left + i * step + (step - barW) / 2
        const y = pad.top + innerH - h
        const isLast = highlightLast && i === data.length - 1
        return (
          <g key={d.label}>
            <rect className={isLast ? 'chart__bar chart__bar--accent' : 'chart__bar'} x={x} y={y} width={barW} height={h} rx={8}>
              <title>{`${d.label}: ${money(d.value)}`}</title>
            </rect>
            <text className="chart__axis" x={x + barW / 2} y={H - 8} textAnchor="middle">
              {d.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
