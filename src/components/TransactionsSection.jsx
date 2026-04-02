import React, { useState } from 'react'
import TransactionList from './TransactionList'
import AddTransactionForm from './AddTransactionForm'
import '../styles/TransactionsSection.css'

const TransactionsSection = ({
  transactions,
  onAddTransaction,
  onDeleteTransaction,
  filterType,
  setFilterType,
  searchTerm,
  setSearchTerm,
  role,
}) => {
  const [sortBy, setSortBy] = useState('date-desc')
  const [showAddForm, setShowAddForm] = useState(false)

  const getSortedTransactions = () => {
    let sorted = [...transactions]
    
    switch (sortBy) {
      case 'date-desc':
        sorted.sort((a, b) => new Date(b.date) - new Date(a.date))
        break
      case 'date-asc':
        sorted.sort((a, b) => new Date(a.date) - new Date(b.date))
        break
      case 'amount-desc':
        sorted.sort((a, b) => b.amount - a.amount)
        break
      case 'amount-asc':
        sorted.sort((a, b) => a.amount - b.amount)
        break
      default:
        break
    }
    
    return sorted
  }

  const sortedTransactions = getSortedTransactions()

  return (
    <section className="transactions-section">
      <div className="transactions-header">
        <h2>Transactions</h2>
        {role === 'admin' && (
          <button
            className="btn-add-transaction"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? '✕ Close' : '+ Add Transaction'}
          </button>
        )}
      </div>

      {showAddForm && role === 'admin' && (
        <AddTransactionForm
          onAdd={(transaction) => {
            onAddTransaction(transaction)
            setShowAddForm(false)
          }}
        />
      )}

      <div className="filters-bar">
        <input
          type="text"
          placeholder="Search by category or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="date-desc">Latest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>

      <TransactionList
        transactions={sortedTransactions}
        onDelete={onDeleteTransaction}
        canDelete={role === 'admin'}
      />
    </section>
  )
}

export default TransactionsSection
