'use client'

interface Point {
  label: string
  value: number
}

// Simple, dependency-free area chart rendered as SVG.
export function AreaChart({
  data,
  height = 160,
  color = 'var(--color-primary)',
}: {
  data: Point[]
  height?: number
  color?: string
}) {
  const width = 480
  const pad = 8
  const max = Math.max(...data.map((d) => d.value)) * 1.1
  const min = Math.min(...data.map((d) => d.value), 0)
  const range = max - min || 1
  const stepX = (width - pad * 2) / (data.length - 1)

  const points = data.map((d, i) => {
    const x = pad + i * stepX
    const y = pad + (1 - (d.value - min) / range) * (height - pad * 2)
    return [x, y] as const
  })

  const linePath = points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ')
  const areaPath = `${linePath} L${points[points.length - 1][0].toFixed(1)},${height - pad} L${points[0][0].toFixed(1)},${height - pad} Z`

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        preserveAspectRatio="none"
        style={{ height }}
      >
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#areaFill)" />
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill={color} />
        ))}
      </svg>
      <div className="mt-2 flex justify-between px-1 text-[11px] text-muted-foreground">
        {data.map((d) => (
          <span key={d.label}>{d.label}</span>
        ))}
      </div>
    </div>
  )
}

export function BarChart({
  data,
  height = 160,
  color = 'var(--color-primary)',
}: {
  data: Point[]
  height?: number
  color?: string
}) {
  const max = Math.max(...data.map((d) => d.value)) * 1.15 || 1
  return (
    <div className="w-full">
      <div className="flex items-end gap-2" style={{ height }}>
        {data.map((d) => (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex w-full flex-1 items-end">
              <div
                className="w-full rounded-t-md transition-all"
                style={{
                  height: `${(d.value / max) * 100}%`,
                  background: `linear-gradient(180deg, ${color}, ${color}55)`,
                }}
                title={String(d.value)}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between px-1 text-[11px] text-muted-foreground">
        {data.map((d) => (
          <span key={d.label} className="flex-1 text-center">
            {d.label}
          </span>
        ))}
      </div>
    </div>
  )
}
