import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useSubscription } from '../contexts/SubscriptionContext'
import Modal from '../components/Modal'
import { User, CreditCard, Bell, Shield, AlertTriangle } from 'lucide-react'

const Settings = () => {
  const { user } = useAuth()
  const { subscriptions, subscriptionPlans } = useSubscription()
  const [activeTab, setActiveTab] = useState('profile')
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [notificationSettings, setNotificationSettings] = useState({
    usageAlerts: true,
    billingNotifications: true,
    weeklyReports: false,
    overageWarnings: true
  })

  const activeSubscription = subscriptions.find(sub => sub.status === 'active')
  const currentPlan = subscriptionPlans.find(plan => plan.planId === activeSubscription?.planId)

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ]

  const handleNotificationChange = (setting) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }))
  }

  const handleCancelSubscription = () => {
    // In real app, this would call Stripe API to cancel subscription
    console.log('Cancelling subscription...')
    setShowCancelModal(false)
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-md">
            <h3 className="text-lg font-semibold text-text-primary">Profile Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={user?.email || ''}
                  className="input"
                  disabled
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Customer ID
                </label>
                <input
                  type="text"
                  value={user?.stripeCustomerId || ''}
                  className="input"
                  disabled
                />
              </div>
            </div>
            <button className="btn btn-primary">
              Update Profile
            </button>
          </div>
        )

      case 'billing':
        return (
          <div className="space-y-md">
            <h3 className="text-lg font-semibold text-text-primary">Billing Information</h3>
            
            {activeSubscription ? (
              <div className="space-y-md">
                <div className="bg-gray-50 rounded-lg p-md">
                  <h4 className="font-medium text-text-primary mb-2">Current Plan</h4>
                  <div className="grid grid-cols-2 gap-md text-sm">
                    <div>
                      <span className="text-text-secondary">Plan:</span>
                      <span className="ml-2 font-medium">{currentPlan?.name}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Price:</span>
                      <span className="ml-2 font-medium">${currentPlan?.basePrice}/month</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Token Allowance:</span>
                      <span className="ml-2 font-medium">{currentPlan?.tokenAllowance?.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Overage Rate:</span>
                      <span className="ml-2 font-medium">${currentPlan?.overageRate}/token</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-md">
                  <button className="btn btn-outline">
                    Change Plan
                  </button>
                  <button className="btn btn-outline">
                    Update Payment Method
                  </button>
                  <button
                    onClick={() => setShowCancelModal(true)}
                    className="btn btn-destructive"
                  >
                    Cancel Subscription
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-lg">
                <p className="text-text-secondary">No active subscription</p>
                <button className="btn btn-primary mt-md">
                  Choose a Plan
                </button>
              </div>
            )}
          </div>
        )

      case 'notifications':
        return (
          <div className="space-y-md">
            <h3 className="text-lg font-semibold text-text-primary">Notification Preferences</h3>
            
            <div className="space-y-md">
              {Object.entries(notificationSettings).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between p-md bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-text-primary capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </h4>
                    <p className="text-sm text-text-secondary">
                      {key === 'usageAlerts' && 'Get notified when you reach usage milestones'}
                      {key === 'billingNotifications' && 'Receive billing and payment notifications'}
                      {key === 'weeklyReports' && 'Get weekly usage summary reports'}
                      {key === 'overageWarnings' && 'Alert when approaching overage limits'}
                    </p>
                  </div>
                  <button
                    onClick={() => handleNotificationChange(key)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      value ? 'bg-accent' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )

      case 'security':
        return (
          <div className="space-y-md">
            <h3 className="text-lg font-semibold text-text-primary">Security Settings</h3>
            
            <div className="space-y-md">
              <div className="bg-gray-50 rounded-lg p-md">
                <h4 className="font-medium text-text-primary mb-2">Password</h4>
                <p className="text-sm text-text-secondary mb-md">
                  Last changed: {new Date().toLocaleDateString()}
                </p>
                <button className="btn btn-outline">
                  Change Password
                </button>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-md">
                <h4 className="font-medium text-text-primary mb-2">Two-Factor Authentication</h4>
                <p className="text-sm text-text-secondary mb-md">
                  Add an extra layer of security to your account
                </p>
                <button className="btn btn-outline">
                  Enable 2FA
                </button>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-md">
                <h4 className="font-medium text-text-primary mb-2">API Keys</h4>
                <p className="text-sm text-text-secondary mb-md">
                  Manage API keys for integrations
                </p>
                <button className="btn btn-outline">
                  Manage API Keys
                </button>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-lg">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">
          Manage your account preferences and billing
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-lg">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-2">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left transition-colors ${
                  activeTab === id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 card">
          {renderTabContent()}
        </div>
      </div>

      {/* Cancel Subscription Modal */}
      <Modal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        title="Cancel Subscription"
      >
        <div className="space-y-md">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-red-600 mt-1" size={20} />
            <div>
              <p className="font-medium text-text-primary">
                Are you sure you want to cancel your subscription?
              </p>
              <p className="text-sm text-text-secondary mt-1">
                You'll lose access to all features at the end of your current billing period.
                Your data will be preserved for 30 days in case you want to reactivate.
              </p>
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-md">
            <h4 className="font-medium text-red-800 mb-2">What happens when you cancel:</h4>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• Access continues until {activeSubscription?.currentPeriodEnd && new Date(activeSubscription.currentPeriodEnd).toLocaleDateString()}</li>
              <li>• No further charges will be made</li>
              <li>• You can reactivate anytime within 30 days</li>
              <li>• All usage data will be preserved</li>
            </ul>
          </div>
          
          <div className="flex gap-md">
            <button
              onClick={() => setShowCancelModal(false)}
              className="btn btn-secondary flex-1"
            >
              Keep Subscription
            </button>
            <button
              onClick={handleCancelSubscription}
              className="btn btn-destructive flex-1"
            >
              Cancel Subscription
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Settings