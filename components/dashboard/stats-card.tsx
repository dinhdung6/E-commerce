'use client'

import { Card } from '@/components/ui/card'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { LucideIcon } from 'lucide-react'

/**
 * StatsCard Component Props
 */
interface StatsCardProps {
  title: string
  value: string
  icon: LucideIcon
  trend?: number
  description?: string
}

/**
 * StatsCard Component
 * 
 * Displays a statistic with:
 * - Icon
 * - Title and value
 * - Optional trend indicator (positive/negative)
 * - Description text
 * 
 * @param title - Card title
 * @param value - Main value to display
 * @param icon - Lucide icon component
 * @param trend - Optional trend percentage (positive or negative)
 * @param description - Optional description text
 */
export function StatsCard({
  title,
  value,
  icon: Icon,
  trend,
  description,
}: StatsCardProps) {
  const isTrendPositive = trend ? trend > 0 : false

  return (
    <Card className="border-border bg-card p-6 hover:shadow-lg transition-shadow">
      {/* Header with Icon */}
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>

      {/* Main Value */}
      <div className="space-y-2">
        <p className="text-2xl font-bold text-foreground">{value}</p>

        {/* Trend and Description */}
        <div className="flex items-center gap-2">
          {trend !== undefined && (
            <>
              <div
                className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${
                  isTrendPositive
                    ? 'bg-accent/10 text-accent'
                    : 'bg-destructive/10 text-destructive'
                }`}
              >
                {isTrendPositive ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                <span>{Math.abs(trend)}%</span>
              </div>
            </>
          )}
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
    </Card>
  )
}
