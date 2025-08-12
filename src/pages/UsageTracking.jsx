import React, { useState } from 'react'
import { useSubscription } from '../contexts/SubscriptionContext'
import UsageChart from '../components/UsageChart'
import UsageTable from '../components/UsageTable'
import { Activity, TrendingUp, AlertCircle } from 'lucide-react'
import { format, subDays } from 'date-fns'

const UsageTracking = () => {
  const { subscriptions, subscriptionPlans, usageRecords, recordUsage } = useSubscription()
  const [dateRange, setDateRange] = useState('30')
  const [showSimulator, setShowSimulator] = useState(false)
  const [simulatedTokens, setSimulatedTokens] = useState(100)
  
  const activeSubscription = subscriptions.find(sub => sub.status === 'active')
  const currentPlan = subscriptionPlans.find(plan => plan.planId === activeSubscription?.planId)
  
  // Filter records by date range
  const filteredRecords = usageRecords.filter(record => {
    const recordDate = new Date(record.timestamp)
    const cutoffDate = subDays(new Date(), parseInt(dateRange))
    return recordDate >= cutoffDate
  })

  const totalUsage = activeSubscription?.usageConsumed || 0
  const allowance = currentPlan?.tokenAllowance || 0
  const usagePercentage = Math.round((totalUsage / allowance) * 100)
  const remainingTokens = Math.max(0, allowance - totalUsage)
  const overageTokens = Math.max(0, totalUsage - allowance)

  const handleSimulateUsage = async () => {
    if (activeSubscription) {
      await recordUsage(activeSubscription.subscriptionId, simulatedTokens)
      setSimulatedTokens(100)
    }
  }

  if (!activeSubscription) {
    return (
      <div className="card text-center">
        <AlertCircle className="mx-auto text-gray-400 mb-md" size={48} />
        <h2 className="text-xl font-semibold text-text-primary mb-2">No Active Subscription</h2>
        <p className="text-text-secondary">
          You need an active subscription to track usage.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-lg">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Usage Tracking</h1>
          <p className="text-text-secondary mt-1">
            Monitor your token consumption and billing
          </p>
        </div>
        
        <div className="flex gap-md">
          <button
            onClick={() => setShowSimulator(!showSimulator)}
            className="btn btn-outline"
          >
            {showSimulator ? 'Hide' : 'Show'} Simulator
          </button>
          
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input w-auto"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Usage Simulator */}
      {showSimulator && (
        <div className="card bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-md">Usage Simulator</h3>
          <p className="text-blue-700 text-sm mb-md">
            Simulate token usage to see how it affects your billing
          </p>
          <div className="flex gap-md items-end">
            <div>
              <label className="block text-sm font-medium text-blue-800 mb-1">
                Tokens to Simulate
              </label>
              <input
                type="number"
                value={simulatedTokens}
                onChange={(e) => setSimulatedTokens(parseInt(e.target.value))}
                className="input w-32"
                min="1"
                max="1000"
              />
            </div>
            <button
              onClick={handleSimulateUsage}
              className="btn btn-primary"
            >
              Simulate Usage
            </button>
          </div>
        </div>
      )}

      {/* Usage Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="text-blue-600" size={24} />
            <span className="font-medium">Total Usage</span>
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {totalUsage.toLocaleString()}
          </div>
          <div className="text-sm text-text-secondary">
            of {allowance.toLocaleString()} tokens
          </div>
          <div className="mt-2 bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${
                usagePercentage > 100 ? 'bg-red-500' : 
                usagePercentage > 80 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(usagePercentage, 100)}%` }}
            />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-green-600" size={24} />
            <span className="font-medium">Remaining</span>
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {remainingTokens.toLocaleString()}
          </div>
          <div className="text-sm text-text-secondary">tokens left</div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle className="text-red-600" size={24} />
            <span className="font-medium">Overage</span>
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {overageTokens.toLocaleString()}
          </div>
          <div className="text-sm text-text-secondary">
            ${(overageTokens * (currentPlan?.overageRate || 0)).toFixed(2)} cost
          </div>
        </div>
      </div>

      {/* Usage Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-md">
          Usage Trend ({dateRange} days)
        </h3>
        <UsageChart data={filteredRecords} />
      </div>

      {/* Usage Table */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-md">Usage History</h3>
        <UsageTable records={filteredRecords} />
      </div>
    </div>
  )
}

export default UsageTracking