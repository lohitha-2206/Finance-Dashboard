import React from 'react'
import { getChartData } from '../data/mockData'
import '../styles/BalanceTrend.css'

const BalanceTrend = ({ transactions }) => {
  const trendData = getChartData(transactions)
  
  if (trendData.length === 0) {
    return (
      <div className="balance-trend">
        <h3>Balance Trend</h3>
        <p className="no-data">No data available</p>
      </div>
    )
  }

  const maxBalance = Math.max(...trendData.map(d => d.balance), 0)
  const minBalance = Math.min(...trendData.map(d => d.balance), 0)
  const range = maxBalance - minBalance || 1

  const points = trendData.map((d, i) => {
    const x = (i / (trendData.length - 1 || 1)) * 100
    const y = ((d.balance - minBalance) / range) * 100
    return { x, y, balance: d.balance, date: d.date }
  })

  return (
    <div className="balance-trend">
      <h3>Balance Trend Over Time</h3>
      <svg viewBox="0 0 100 60" className="trend-chart">
        {/* Grid lines */}
        <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" opacity="0.1" />
        <line x1="0" y1="25" x2="100" y2="25" stroke="currentColor" opacity="0.1" />
        
        {/* Line */}
        <polyline
          points={points.map(p => `${p.x},${50 - p.y + 25}`).join(' ')}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          vectorEffect="non-scaling-stroke"
        />
        
        {/* Points */}
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={50 - p.y + 25}
            r="0.5"
            fill="currentColor"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="trend-info">
        <p>Latest Balance: <strong>${trendData[trendData.length - 1].balance.toFixed(2)}</strong></p>
      </div>
    </div>
  )
}

export default BalanceTrend
