import React from 'react'
import { useSubscription } from '../contexts/SubscriptionContext'
import { useAuth } from '../contexts/AuthContext'
import StatsCard from '../components/StatsCard'
import UsageChart from '../components/UsageChart'
import RecentActivity from '../components/RecentActivity'
import { CreditCard, Activity, AlertTriangle, TrendingUp } from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()
  const { subscriptions, subscriptionPlans, usageRecords } = useSubscription()
  
  const activeSubscription = subscriptions.find(sub => sub.status === 'active')
  const currentPlan = subscriptionPlans.find(plan => plan.planId === activeSubscription?.planId)
  
  const totalUsage = activeSubscription?.usageConsumed || 0
  const allowance = currentPlan?.tokenAllowance || 0
  const usagePercentage = Math.round((totalUsage / allowance) * 100)
  const overageTokens = Math.max(0, totalUsage - allowance)
  const projectedOverageCost = overageTokens * (currentPlan?.overageRate || 0)

  const stats = [
    {
      title: 'Current Plan',
      value: currentPlan?.name || 'No Plan',
      icon: CreditCard,
      color: 'text-blue-600'
    },
    {
      title: 'Tokens Used',
      value: `${totalUsage.toLocaleString()} / ${allowance.toLocaleString()}`,
      icon: Activity,
      color: 'text-green-600'
    },
    {
      title: 'Usage',
      value: `${usagePercentage}%`,
      icon: TrendingUp,
      color: usagePercentage > 80 ? 'text-red-600' : 'text-blue-600'
    },
    {
      title: 'Overage Cost',
      value: `$${projectedOverageCost.toFixed(2)}`,
      icon: AlertTriangle,
      color: projectedOverageCost > 0 ? 'text-red-600' : 'text-gray-600'
    }
  ]

  return (
    <div className="space-y-lg">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">
            Welcome back, {user?.email?.split('@')[0]}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Usage Warning */}
      {usagePercentage > 80 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-md">
          <div className="flex items-center gap-2">
            <AlertTriangle className="text-red-600" size={20} />
            <span className="font-medium text-red-800">Usage Alert</span>
          </div>
          <p className="text-red-700 mt-1">
            You've used {usagePercentage}% of your monthly allowance. 
            {overageTokens > 0 && ` You have ${overageTokens} overage tokens.`}
          </p>
        </div>
      )}

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-md">Usage Trend</h3>
          <UsageChart data={usageRecords} />
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-md">Recent Activity</h3>
          <RecentActivity records={usageRecords.slice(-5)} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard