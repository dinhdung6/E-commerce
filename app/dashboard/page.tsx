'use client'

import { ProductList } from '@/components/dashboard/product-list'
import { StatsCard } from '@/components/dashboard/stats-card'
import { Package, Users, ShoppingCart, TrendingUp } from 'lucide-react'

/**
 * Dashboard Home Page Component
 * 
 * Main dashboard view featuring:
 * - Key statistics cards
 * - Product management list
 * - Responsive grid layout
 */
export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome to your e-commerce admin panel</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Products"
          value="1,245"
          icon={Package}
          trend={12}
          description="Last month"
        />
        <StatsCard
          title="Total Orders"
          value="3,890"
          icon={ShoppingCart}
          trend={8}
          description="Last month"
        />
        <StatsCard
          title="Active Users"
          value="892"
          icon={Users}
          trend={-3}
          description="Last month"
        />
        <StatsCard
          title="Revenue"
          value="$125,450"
          icon={TrendingUp}
          trend={23}
          description="Last month"
        />
      </div>

      {/* Products Section */}
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Products</h2>
          <p className="text-muted-foreground text-sm">Manage your product inventory</p>
        </div>
        <ProductList />
      </div>
    </div>
  )
}
