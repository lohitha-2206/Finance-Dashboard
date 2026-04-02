import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header'
import DashboardOverview from './components/DashboardOverview'
import TransactionsSection from './components/TransactionsSection'
import InsightsSection from './components/InsightsSection'
import { mockTransactions } from './data/mockData'

export default function App() {
  const storageKey = useMemo(() => 'financeDashboard:v1', [])
  const [transactions, setTransactions] = useState(mockTransactions)
  const [role, setRole] = useState('viewer')
  const [darkMode, setDarkMode] = useState(false)
  const [filterType, setFilterType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (!raw) return
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed?.transactions)) setTransactions(parsed.transactions)
      if (parsed?.role === 'viewer' || parsed?.role === 'admin') setRole(parsed.role)
      if (typeof parsed?.darkMode === 'boolean') setDarkMode(parsed.darkMode)
    } catch {
      // ignore corrupted localStorage
    }
  }, [storageKey])

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ transactions, role, darkMode })
      )
    } catch {
      // ignore storage quota / private mode
    }
  }, [transactions, role, darkMode, storageKey])

  useEffect(() => {
    document.body.classList.toggle('theme-dark', darkMode)
    document.documentElement.classList.toggle('theme-dark', darkMode)

    return () => {
      document.body.classList.remove('theme-dark')
      document.documentElement.classList.remove('theme-dark')
    }
  }, [darkMode])

  const handleAddTransaction = (newTransaction) => {
    setTransactions([newTransaction, ...transactions])
  }

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const getFilteredTransactions = () => {
    return transactions.filter(t => {
      const typeMatch = filterType === 'all' || t.type === filterType
      const searchMatch =
        t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.description.toLowerCase().includes(searchTerm.toLowerCase())
      return typeMatch && searchMatch
    })
  }

  const filteredTransactions = getFilteredTransactions()

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        role={role}
        setRole={setRole}
      />

      <main className="app-main">
        <DashboardOverview transactions={transactions} />

        <TransactionsSection
          transactions={filteredTransactions}
          onAddTransaction={handleAddTransaction}
          onDeleteTransaction={handleDeleteTransaction}
          filterType={filterType}
          setFilterType={setFilterType}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          role={role}
        />

        <InsightsSection transactions={transactions} />
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Finance Dashboard. All rights reserved.</p>
      </footer>
    </div>
  )
}
