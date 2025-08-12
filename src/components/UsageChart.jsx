import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'

const UsageChart = ({ data }) => {
  // Aggregate data by day
  const chartData = data.reduce((acc, record) => {
    const date = format(new Date(record.timestamp), 'MM/dd')
    const existing = acc.find(item => item.date === date)
    
    if (existing) {
      existing.tokens += record.tokensUsed
      existing.cost += record.billedAmount
    } else {
      acc.push({
        date,
        tokens: record.tokensUsed,
        cost: record.billedAmount
      })
    }
    
    return acc
  }, []).slice(-14) // Last 14 days

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="date" 
            stroke="#6b7280"
            fontSize={12}
          />
          <YAxis 
            stroke="#6b7280"
            fontSize={12}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 12px hsla(0 0% 70%/0.08)'
            }}
            formatter={(value, name) => [
              name === 'tokens' ? `${value} tokens` : `$${value.toFixed(2)}`,
              name === 'tokens' ? 'Tokens Used' : 'Cost'
            ]}
          />
          <Line 
            type="monotone" 
            dataKey="tokens" 
            stroke="hsl(210 40% 45%)" 
            strokeWidth={2}
            dot={{ fill: 'hsl(210 40% 45%)', strokeWidth: 2, r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default UsageChart