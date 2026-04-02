import React from 'react'
import '../styles/SummaryCard.css'

const SummaryCard = ({ title, amount, icon, type }) => {
  const formatAmount = (value) => {
    if (type === 'count') return value
    return `$${value.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
  }

  return (
    <div className={`summary-card ${type}`}>
      <div className="card-icon">{icon}</div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className={`card-amount ${type}`}>{formatAmount(amount)}</p>
      </div>
    </div>
  )
}

export default SummaryCard
