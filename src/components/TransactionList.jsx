import React from 'react'
import '../styles/TransactionList.css'

const TransactionList = ({ transactions, onDelete, canDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="transaction-list">
        <p className="no-transactions">No transactions found</p>
      </div>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const formatAmount = (amount) => {
    return `$${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
  }

  return (
    <div className="transaction-list">
      <div className="transactions-table">
        <div className="table-header">
          <div className="th date">Date</div>
          <div className="th category">Category</div>
          <div className="th description">Description</div>
          <div className="th type">Type</div>
          <div className="th amount">Amount</div>
          {canDelete && <div className="th action">Action</div>}
        </div>

        {transactions.map(transaction => (
          <div key={transaction.id} className="table-row">
            <div className="td date">{formatDate(transaction.date)}</div>
            <div className="td category">{transaction.category}</div>
            <div className="td description">{transaction.description}</div>
            <div className={`td type ${transaction.type}`}>
              {transaction.type === 'income' ? 'Income' : 'Expense'}
            </div>
            <div className={`td amount ${transaction.type}`}>
              {transaction.type === 'income' ? '+' : '-'}{formatAmount(transaction.amount)}
            </div>
            {canDelete && (
              <div className="td action">
                <button
                  className="btn-delete"
                  onClick={() => onDelete(transaction.id)}
                  title="Delete transaction"
                >
                  🗑️
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default TransactionList
