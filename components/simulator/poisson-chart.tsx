'use client'

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

interface PoissonChartProps {
  data: { k: number; prob: number; cumulative: number }[]
}

export function PoissonChart({ data }: PoissonChartProps) {
  return (
    <div className="w-full h-[240px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
          <XAxis
            dataKey="k"
            tick={{ fontSize: 10 }}
            label={{
              value: 'Nombre de blocs gagnés',
              position: 'insideBottom',
              offset: -10,
              fontSize: 11,
            }}
          />
          <YAxis
            tick={{ fontSize: 10 }}
            label={{
              value: 'Probabilité (%)',
              angle: -90,
              position: 'insideLeft',
              fontSize: 11,
            }}
          />
          <Tooltip
            formatter={(value: number) => [`${value.toFixed(2)}%`, 'Probabilité']}
            labelFormatter={(label) => `${label} bloc(s)`}
            contentStyle={{
              backgroundColor: 'var(--popover)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Bar dataKey="prob" fill="#378ADD" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
