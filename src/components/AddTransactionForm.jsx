import React, { useState } from 'react'
import '../styles/AddTransactionForm.css'

const AddTransactionForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    category: 'Shopping',
    description: '',
    type: 'expense',
    amount: '',
  })

  const categories = ['Groceries', 'Utilities', 'Entertainment', 'Transport', 'Salary', 'Dining', 'Healthcare', 'Shopping', 'Freelance', 'Subscriptions', 'Insurance', 'Other']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      alert('Please enter a valid amount')
      return
    }

    const newTransaction = {
      id: Date.now(),
      date: formData.date,
      category: formData.category,
      description: formData.description || formData.category,
      type: formData.type,
      amount: parseFloat(formData.amount),
    }

    onAdd(newTransaction)
    
    setFormData({
      date: new Date().toISOString().split('T')[0],
      category: 'Shopping',
      description: '',
      type: 'expense',
      amount: '',
    })
  }

  return (
    <form className="add-transaction-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="type">Type</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            id="amount"
            name="amount"
            placeholder="0.00"
            step="0.01"
            min="0"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <input
            type="text"
            id="description"
            name="description"
            placeholder="Optional description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>
      </div>

      <button type="submit" className="btn-submit">
        Add Transaction
      </button>
    </form>
  )
}

export default AddTransactionForm
