import React from 'react'
import { calculateSummary } from '../data/mockData'
import SummaryCard from './SummaryCard'
import BalanceTrend from './BalanceTrend'
import SpendingBreakdown from './SpendingBreakdown'
import '../styles/DashboardOverview.css'

const DashboardOverview = ({ transactions }) => {
  const summary = calculateSummary(transactions)

  return (
    <section className="dashboard-overview">
      <h2 className="section-title">Dashboard Overview</h2>
      
      <div className="summary-cards">
        <SummaryCard 
          title="Total Balance" 
          amount={summary.balance} 
          icon="💵"
          type="balance"
        />
        <SummaryCard 
          title="Total Income" 
          amount={summary.income} 
          icon="📈"
          type="income"
        />
        <SummaryCard 
          title="Total Expenses" 
          amount={summary.expenses} 
          icon="📉"
          type="expense"
        />
        <SummaryCard 
          title="Transactions" 
          amount={transactions.length} 
          icon="📋"
          type="count"
        />
      </div>

      <div className="visualizations">
        <BalanceTrend transactions={transactions} />
        <SpendingBreakdown transactions={transactions} />
      </div>
    </section>
  )
}

export default DashboardOverview
