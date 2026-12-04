import { cx } from '../../lib/format'
import './Skeleton.css'

export interface SkeletonProps {
  shape?: 'line' | 'block' | 'circle'
  width?: string
  height?: string
}

export function Skeleton({ shape = 'line', width, height }: SkeletonProps) {
  return <span className={cx('skeleton', `skeleton--${shape}`)} style={{ width, height }} aria-hidden="true" />
}

export function SkeletonRows({ rows = 5 }: { rows?: number }) {
  return (
    <div className="skeleton-rows" role="status" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div className="skeleton-rows__row" key={i}>
          <Skeleton shape="circle" width="2.2rem" height="2.2rem" />
          <Skeleton width="30%" />
          <Skeleton width="18%" />
          <Skeleton width="12%" />
        </div>
      ))}
    </div>
  )
}
