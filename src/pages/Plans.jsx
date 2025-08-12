import React, { useState } from 'react'
import { useSubscription } from '../contexts/SubscriptionContext'
import PlanCard from '../components/PlanCard'
import Modal from '../components/Modal'
import { Check } from 'lucide-react'

const Plans = () => {
  const { subscriptionPlans, subscriptions, createSubscription, loading } = useSubscription()
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  
  const activeSubscription = subscriptions.find(sub => sub.status === 'active')

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan)
    setShowConfirmModal(true)
  }

  const handleConfirmSubscription = async () => {
    if (selectedPlan) {
      await createSubscription(selectedPlan.planId)
      setShowConfirmModal(false)
      setSelectedPlan(null)
    }
  }

  const features = {
    plan_basic: [
      '1,000 tokens per month',
      'Basic usage analytics',
      'Email support',
      'Standard overage rates'
    ],
    plan_pro: [
      '5,000 tokens per month',
      'Advanced usage analytics',
      'Priority email support',
      'Reduced overage rates',
      'Usage alerts',
      'API access'
    ],
    plan_enterprise: [
      '15,000 tokens per month',
      'Custom usage analytics',
      'Dedicated support',
      'Lowest overage rates',
      'Advanced alerts',
      'Full API access',
      'Custom integrations',
      'SLA guarantee'
    ]
  }

  return (
    <div className="space-y-lg">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary">Subscription Plans</h1>
        <p className="text-text-secondary mt-2">
          Choose the perfect plan for your usage needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        {subscriptionPlans.map((plan) => (
          <PlanCard
            key={plan.planId}
            plan={plan}
            features={features[plan.planId] || []}
            isActive={activeSubscription?.planId === plan.planId}
            onSelect={() => handleSelectPlan(plan)}
          />
        ))}
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirm Subscription"
      >
        {selectedPlan && (
          <div className="space-y-md">
            <p className="text-text-secondary">
              Are you sure you want to subscribe to the {selectedPlan.name} plan?
            </p>
            
            <div className="bg-gray-50 rounded-lg p-md">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Monthly Cost:</span>
                <span className="text-lg font-bold">${selectedPlan.basePrice}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-text-secondary">Token Allowance:</span>
                <span className="text-sm">{selectedPlan.tokenAllowance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Overage Rate:</span>
                <span className="text-sm">${selectedPlan.overageRate}/token</span>
              </div>
            </div>
            
            <div className="flex gap-md">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="btn btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmSubscription}
                disabled={loading}
                className="btn btn-primary flex-1"
              >
                {loading ? 'Processing...' : 'Confirm'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Plans