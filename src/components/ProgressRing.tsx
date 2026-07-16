interface ProgressRingProps {
  value: number
  max: number
  label?: string
  size?: number
}

export default function ProgressRing({ value, max, label = 'day', size = 88 }: ProgressRingProps) {
  const stroke = 6
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = max <= 0 ? 0 : Math.min(1, value / max)
  const offset = c * (1 - pct)

  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,248,240,0.08)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#E8A820" />
          </linearGradient>
        </defs>
      </svg>
      <div className="ring-center">
        <div>
          <strong>{value}</strong>
          <div>
            <small>{label}</small>
          </div>
        </div>
      </div>
    </div>
  )
}
