import React from 'react'
import { formatDistanceToNow } from 'date-fns'
import { Activity } from 'lucide-react'

const RecentActivity = ({ records }) => {
  if (!records || records.length === 0) {
    return (
      <div className="text-center py-8 text-text-secondary">
        <Activity size={48} className="mx-auto mb-2 opacity-50" />
        <p>No recent activity</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {records.map((record) => (
        <div key={record.recordId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-accent rounded-full" />
            <div>
              <p className="font-medium text-text-primary">
                {record.tokensUsed} tokens used
              </p>
              <p className="text-sm text-text-secondary">
                {formatDistanceToNow(new Date(record.timestamp), { addSuffix: true })}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-medium text-text-primary">
              ${record.billedAmount.toFixed(2)}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default RecentActivity