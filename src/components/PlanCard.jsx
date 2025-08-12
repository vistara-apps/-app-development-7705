import React from 'react'
import { Check, Star } from 'lucide-react'

const PlanCard = ({ plan, features, isActive, onSelect }) => {
  const isPopular = plan.planId === 'plan_pro'

  return (
    <div className={`card relative ${
      isPopular ? 'ring-2 ring-accent' : ''
    } ${isActive ? 'bg-blue-50 border-blue-200' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
            <Star size={14} />
            Most Popular
          </div>
        </div>
      )}
      
      {isActive && (
        <div className="absolute top-4 right-4">
          <div className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
            Current Plan
          </div>
        </div>
      )}

      <div className="text-center mb-lg">
        <h3 className="text-xl font-bold text-text-primary">{plan.name}</h3>
        <div className="mt-2">
          <span className="text-3xl font-bold text-text-primary">${plan.basePrice}</span>
          <span className="text-text-secondary">/month</span>
        </div>
      </div>

      <div className="space-y-md mb-lg">
        <div className="text-sm text-text-secondary">
          <div className="flex justify-between mb-1">
            <span>Token Allowance:</span>
            <span className="font-medium">{plan.tokenAllowance.toLocaleString()}</span>
          </div>
          <div className="flex justify-between mb-1">
            <span>Overage Rate:</span>
            <span className="font-medium">${plan.overageRate}/token</span>
          </div>
          <div className="flex justify-between">
            <span>Usage Cap:</span>
            <span className="font-medium">{plan.usageCap.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-lg">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-2">
            <Check size={16} className="text-accent" />
            <span className="text-sm text-text-primary">{feature}</span>
          </div>
        ))}
      </div>

      <button
        onClick={() => onSelect(plan)}
        disabled={isActive}
        className={`btn w-full ${
          isActive 
            ? 'btn-secondary cursor-not-allowed' 
            : isPopular 
              ? 'btn-accent' 
              : 'btn-primary'
        }`}
      >
        {isActive ? 'Current Plan' : 'Select Plan'}
      </button>
    </div>
  )
}

export default PlanCard