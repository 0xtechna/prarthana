import type { CSSProperties } from 'react'
import type { Deity } from '../data/prayers'

interface DeitySealProps {
  deity: Deity
  size?: 'sm' | 'md' | 'lg'
  selected?: boolean
}

export default function DeitySeal({ deity, size = 'md', selected }: DeitySealProps) {
  const style = {
    '--deity-accent': deity.accent,
    '--deity-soft': deity.soft,
  } as CSSProperties

  return (
    <span
      className={`deity-seal deity-seal-${size}${selected ? ' selected' : ''}`}
      style={style}
      aria-hidden="true"
    >
      <span>{deity.symbol}</span>
    </span>
  )
}
