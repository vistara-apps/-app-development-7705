import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Plans from './pages/Plans'
import UsageTracking from './pages/UsageTracking'
import Settings from './pages/Settings'
import Login from './pages/Login'
import { AuthProvider } from './contexts/AuthContext'
import { SubscriptionProvider } from './contexts/SubscriptionContext'

// Initialize Stripe (using test key for demo)
const stripePromise = loadStripe('pk_test_51234567890abcdef...')

function App() {
  return (
    <Elements stripe={stripePromise}>
      <AuthProvider>
        <SubscriptionProvider>
          <div className="min-h-screen bg-background">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="plans" element={<Plans />} />
                <Route path="usage" element={<UsageTracking />} />
                <Route path="settings" element={<Settings />} />
              </Route>
            </Routes>
          </div>
        </SubscriptionProvider>
      </AuthProvider>
    </Elements>
  )
}

export default App