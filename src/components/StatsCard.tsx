import { ReactNode } from 'react'

interface StatsCardProps {
  title: string
  value: string | number
  change: string
  icon: ReactNode
  positive: boolean
}

export default function StatsCard({
  title,
  value,
  change,
  icon,
  positive,
}: StatsCardProps) {
  return (
    <div className="bg-primary rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <h3 className="text-2xl font-bold mt-2">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${positive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
          {icon}
        </div>
      </div>
      <p className={`text-sm font-medium ${positive ? 'text-success' : 'text-danger'}`}>
        {change}
      </p>
    </div>
  )
}
