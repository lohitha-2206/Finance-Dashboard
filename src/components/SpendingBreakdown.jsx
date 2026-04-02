import React from 'react'
import { getCategorySpending } from '../data/mockData'
import '../styles/SpendingBreakdown.css'

const SpendingBreakdown = ({ transactions }) => {
  const categoryData = getCategorySpending(transactions)
  
  if (categoryData.length === 0) {
    return (
      <div className="spending-breakdown">
        <h3>Spending Breakdown by Category</h3>
        <p className="no-data">No expenses recorded</p>
      </div>
    )
  }

  const total = categoryData.reduce((sum, item) => sum + item.amount, 0)
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2']

  return (
    <div className="spending-breakdown">
      <h3>Spending Breakdown by Category</h3>
      <div className="breakdown-chart">
        {categoryData.map((item, i) => {
          const percentage = (item.amount / total) * 100
          return (
            <div key={i} className="category-bar">
              <div className="bar-label">{item.category}</div>
              <div className="bar-container">
                <div
                  className="bar-fill"
                  style={{
                    width: percentage + '%',
                    backgroundColor: colors[i % colors.length],
                  }}
                />
              </div>
              <div className="bar-amount">${item.amount.toFixed(2)}</div>
            </div>
          )
        })}
      </div>
      <div className="breakdown-total">
        <p>Total Spending: <strong>${total.toFixed(2)}</strong></p>
      </div>
    </div>
  )
}

export default SpendingBreakdown
