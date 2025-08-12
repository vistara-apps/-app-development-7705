import React from 'react'
import { format } from 'date-fns'

const UsageTable = ({ records }) => {
  if (!records || records.length === 0) {
    return (
      <div className="text-center py-8 text-text-secondary">
        <p>No usage records found</p>
      </div>
    )
  }

  // Sort by timestamp (newest first)
  const sortedRecords = [...records].sort((a, b) => 
    new Date(b.timestamp) - new Date(a.timestamp)
  ).slice(0, 20) // Show only last 20 records

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-2 font-medium text-text-secondary">Date</th>
            <th className="text-left py-3 px-2 font-medium text-text-secondary">Time</th>
            <th className="text-right py-3 px-2 font-medium text-text-secondary">Tokens</th>
            <th className="text-right py-3 px-2 font-medium text-text-secondary">Cost</th>
          </tr>
        </thead>
        <tbody>
          {sortedRecords.map((record) => (
            <tr key={record.recordId} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-2 text-text-primary">
                {format(new Date(record.timestamp), 'MMM dd, yyyy')}
              </td>
              <td className="py-3 px-2 text-text-secondary">
                {format(new Date(record.timestamp), 'HH:mm')}
              </td>
              <td className="py-3 px-2 text-right font-medium text-text-primary">
                {record.tokensUsed.toLocaleString()}
              </td>
              <td className="py-3 px-2 text-right font-medium text-text-primary">
                ${record.billedAmount.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UsageTable