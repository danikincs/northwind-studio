import { cx, initials } from '../../lib/format'
import './Avatar.css'

export interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  /** Picks one of the brand tints; defaults from the name. */
  tint?: 1 | 2 | 3 | 4
  status?: 'online' | 'away'
}

export function Avatar({ name, size = 'md', tint, status }: AvatarProps) {
  const t = tint ?? (((name.charCodeAt(0) + name.length) % 4) + 1)
  return (
    <span className={cx('avatar', `avatar--${size}`, `avatar--tint-${t}`)} role="img" aria-label={name}>
      {initials(name)}
      {status && <span className={cx('avatar__status', `avatar__status--${status}`)} />}
    </span>
  )
}

export function AvatarGroup({ names }: { names: string[] }) {
  return (
    <span className="avatar-group">
      {names.map((n) => (
        <Avatar key={n} name={n} size="sm" />
      ))}
    </span>
  )
}
