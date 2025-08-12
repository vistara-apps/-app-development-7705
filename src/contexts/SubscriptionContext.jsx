import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const SubscriptionContext = createContext()

export const useSubscription = () => {
  const context = useContext(SubscriptionContext)
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider')
  }
  return context
}

export const SubscriptionProvider = ({ children }) => {
  const { user } = useAuth()
  const [subscriptions, setSubscriptions] = useState([])
  const [subscriptionPlans, setSubscriptionPlans] = useState([])
  const [usageRecords, setUsageRecords] = useState([])
  const [loading, setLoading] = useState(false)

  // Mock data for demonstration
  const mockPlans = [
    {
      planId: 'plan_basic',
      name: 'Basic',
      basePrice: 29,
      tokenAllowance: 1000,
      overageRate: 0.05,
      overageMarginPercent: 20,
      usageCap: 5000
    },
    {
      planId: 'plan_pro',
      name: 'Pro',
      basePrice: 79,
      tokenAllowance: 5000,
      overageRate: 0.04,
      overageMarginPercent: 25,
      usageCap: 20000
    },
    {
      planId: 'plan_enterprise',
      name: 'Enterprise',
      basePrice: 199,
      tokenAllowance: 15000,
      overageRate: 0.03,
      overageMarginPercent: 30,
      usageCap: 50000
    }
  ]

  useEffect(() => {
    setSubscriptionPlans(mockPlans)
    
    if (user) {
      // Mock user subscription
      const mockSubscription = {
        subscriptionId: 'sub_123',
        userId: user.userId,
        planId: 'plan_pro',
        stripeSubscriptionId: 'sub_stripe_123',
        status: 'active',
        currentPeriodStart: new Date().toISOString(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        usageConsumed: 3247
      }
      
      setSubscriptions([mockSubscription])
      
      // Mock usage records
      const mockUsage = Array.from({ length: 30 }, (_, i) => ({
        recordId: `record_${i}`,
        subscriptionId: 'sub_123',
        timestamp: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString(),
        tokensUsed: Math.floor(Math.random() * 200) + 50,
        billedAmount: Math.floor(Math.random() * 10) + 2
      }))
      
      setUsageRecords(mockUsage)
    }
  }, [user])

  const createSubscription = async (planId) => {
    setLoading(true)
    try {
      // In real app, this would call Stripe API
      const newSubscription = {
        subscriptionId: `sub_${Date.now()}`,
        userId: user.userId,
        planId: planId,
        stripeSubscriptionId: `sub_stripe_${Date.now()}`,
        status: 'active',
        currentPeriodStart: new Date().toISOString(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        usageConsumed: 0
      }
      
      setSubscriptions(prev => [...prev, newSubscription])
      return newSubscription
    } finally {
      setLoading(false)
    }
  }

  const updateSubscription = async (subscriptionId, updates) => {
    setSubscriptions(prev => 
      prev.map(sub => 
        sub.subscriptionId === subscriptionId 
          ? { ...sub, ...updates }
          : sub
      )
    )
  }

  const recordUsage = async (subscriptionId, tokensUsed) => {
    const newRecord = {
      recordId: `record_${Date.now()}`,
      subscriptionId,
      timestamp: new Date().toISOString(),
      tokensUsed,
      billedAmount: tokensUsed * 0.04 // Mock billing calculation
    }
    
    setUsageRecords(prev => [...prev, newRecord])
    
    // Update subscription usage
    setSubscriptions(prev => 
      prev.map(sub => 
        sub.subscriptionId === subscriptionId 
          ? { ...sub, usageConsumed: sub.usageConsumed + tokensUsed }
          : sub
      )
    )
  }

  const value = {
    subscriptions,
    subscriptionPlans,
    usageRecords,
    loading,
    createSubscription,
    updateSubscription,
    recordUsage
  }

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  )
}