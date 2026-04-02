import React from 'react'
import '../styles/InsightsSection.css'

const InsightsSection = ({ transactions }) => {
  const getInsights = () => {
    const categorySpending = {}
    let totalIncome = 0
    let totalExpenses = 0
    const monthlyData = {}

    transactions.forEach(t => {
      if (t.type === 'income') {
        totalIncome += t.amount
      } else {
        totalExpenses += t.amount
        if (!categorySpending[t.category]) {
          categorySpending[t.category] = 0
        }
        categorySpending[t.category] += t.amount
      }

      const month = t.date.substring(0, 7)
      if (!monthlyData[month]) {
        monthlyData[month] = { income: 0, expense: 0 }
      }
      if (t.type === 'income') {
        monthlyData[month].income += t.amount
      } else {
        monthlyData[month].expense += t.amount
      }
    })

    const categoryEntries = Object.entries(categorySpending)
    const highestCategory = categoryEntries.length > 0
      ? categoryEntries.reduce(
          (max, [category, amount]) =>
            amount > max.amount ? { category, amount } : max,
          { category: categoryEntries[0][0], amount: categoryEntries[0][1] }
        )
      : null

    const averageExpense = transactions.filter(t => t.type === 'expense').length > 0
      ? totalExpenses / transactions.filter(t => t.type === 'expense').length
      : 0

    const months = Object.entries(monthlyData).sort()
    let monthComparison = 'N/A'
    if (months.length >= 2) {
      const lastMonth = months[months.length - 1][1]
      const prevMonth = months[months.length - 2][1]
      const lastMonthSpent = lastMonth.expense
      const prevMonthSpent = prevMonth.expense
      const diff = lastMonthSpent - prevMonthSpent
      monthComparison = diff > 0
        ? `+${diff.toFixed(2)} higher than previous month`
        : `${Math.abs(diff).toFixed(2)} lower than previous month`
    }

    const savingsRate = totalIncome > 0
      ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1)
      : 0

    return {
      highestCategory,
      monthComparison,
      savingsRate,
      averageExpense,
    }
  }

  const insights = getInsights()

  return (
    <section className="insights-section">
      <h2>Insights & Analytics</h2>
      
      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-icon">🏆</div>
          <h3>Highest Spending Category</h3>
          <p className="insight-value">
            {insights.highestCategory
              ? `${insights.highestCategory.category}: $${insights.highestCategory.amount.toFixed(2)}`
              : 'No spending data'}
          </p>
        </div>

        <div className="insight-card">
          <div className="insight-icon">📊</div>
          <h3>Monthly Comparison</h3>
          <p className="insight-value">{insights.monthComparison}</p>
        </div>

        <div className="insight-card">
          <div className="insight-icon">💾</div>
          <h3>Savings Rate</h3>
          <p className="insight-value">{insights.savingsRate}%</p>
        </div>

        <div className="insight-card">
          <div className="insight-icon">📈</div>
          <h3>Average Expense</h3>
          <p className="insight-value">
            ${insights.averageExpense.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="insight-tips">
        <h3>💡 Tips</h3>
        <ul>
          <li>Review your spending regularly to identify patterns</li>
          <li>Set spending goals per category to control budget</li>
          <li>Track recurring expenses to find savings opportunities</li>
          <li>Aim for a healthy savings rate of 20% or more</li>
        </ul>
      </div>
    </section>
  )
}

export default InsightsSection
