import React from 'react'

const StatsCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-text-secondary">{title}</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-lg bg-gray-100 ${color}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  )
}

export default StatsCard