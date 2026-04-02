# 🏗️ Architecture & Component Hierarchy

## Component Tree

```
App (Main Component)
├── Header
│   ├── Role Selector (Admin/Viewer)
│   └── Dark Mode Toggle
│
├── DashboardOverview
│   ├── SummaryCard (Balance)
│   ├── SummaryCard (Income)
│   ├── SummaryCard (Expenses)
│   ├── SummaryCard (Count)
│   ├── BalanceTrend (SVG Chart)
│   └── SpendingBreakdown (SVG Chart)
│
├── TransactionsSection
│   ├── AddTransactionForm (Admin only)
│   ├── Filters (Type, Search, Sort)
│   └── TransactionList
│       └── Transaction Row (with Delete button in Admin)
│
├── InsightsSection
│   ├── Insight Card (Highest Category)
│   ├── Insight Card (Monthly Comparison)
│   ├── Insight Card (Savings Rate)
│   ├── Insight Card (Average Expense)
│   └── Tips List
│
└── Footer
```

## State Management Flow

```
App Component (Root)
│
├── State: transactions[]
│   └── TransactionsSection → TransactionList
│       AddTransactionForm (adds)
│       Delete handler (removes)
│
├── State: role ('viewer' | 'admin')
│   ├── Header (displays)
│   ├── RoleContext (provides)
│   └── Controls UI visibility
│
├── State: darkMode (true | false)
│   ├── Header (toggle)
│   └── App class (applies theme)
│
├── State: filterType ('all' | 'income' | 'expense')
│   ├── TransactionsSection (filter control)
│   └── TransactionList (filters data)
│
├── State: searchTerm (string)
│   ├── TransactionsSection (search input)
│   └── Filters transactions
│
└── State: sortBy (date-desc | date-asc | amount-desc | amount-asc)
    └── TransactionsSection (controls sort)
```

## Data Flow

```
mockData.js (Source of Truth)
    ↓
App.jsx (State Management)
    ├── DashboardOverview (Visual Summary)
    ├── TransactionsSection (List & Filters)
    ├── InsightsSection (Analytics)
    └── All Components (Read-Only Display)

User Interactions:
    ├── Add Transaction → App State → All Components Update
    ├── Delete Transaction → App State → All Components Update
    ├── Change Role → RoleContext → UI Changes
    ├── Toggle Dark Mode → App Class Changes → CSS Variables
    ├── Filter/Search → State Updates → TransactionList Re-renders
    └── Sort → State Updates → TransactionList Re-renders
```

## CSS Architecture

```
Global Styles (App.css)
├── CSS Variables (:root)
│   ├── Colors
│   ├── Shadows
│   ├── Spacing
│   └── Transitions
│
├── Dark Mode Variables (.app.dark-mode)
│   └── Overrides for theme
│
└── Layout (.app, .app-main, .dashboard-grid)

Component Styles (styles/*.css)
├── Header.css
├── SummaryCard.css
├── DashboardOverview.css
├── BalanceTrend.css
├── SpendingBreakdown.css
├── TransactionsSection.css
├── TransactionList.css
├── AddTransactionForm.css
└── InsightsSection.css
```

## Data Transformations

```
Raw Transaction Data:
    { id, date, category, type, amount, description }

↓

calculateSummary(transactions)
    → { balance, income, expenses }
    → Used by: SummaryCard

↓

getChartData(transactions)
    → [{ date, balance }, ...]
    → Used by: BalanceTrend

↓

getCategorySpending(transactions)
    → [{ category, amount }, ...]
    → Used by: SpendingBreakdown

↓

Filtered & Sorted (TransactionList)
    → Displayed to User
```

## Role-Based Access Control

```
Role: VIEWER
├── Can: View Dashboard
├── Can: View Transactions
├── Can: Filter/Sort
├── Can: View Insights
├── Can: Toggle Dark Mode
├── Cannot: Add Transactions
├── Cannot: Delete Transactions
└── UI: Add button hidden, Delete button hidden

Role: ADMIN
├── Can: All Viewer actions
├── Can: Add Transactions (Form visible)
├── Can: Delete Transactions (Delete button visible)
└── UI: Full access to all features
```

## Responsive Breakpoints

```
Desktop (1024px+)
├── 2-column grid layout
├── Full-size cards
├── Side-by-side charts
└── Table with all columns

Tablet (768px - 1023px)
├── Reduced grid (1 column)
├── Adjusted padding
├── Responsive cards
└── Scrollable tables

Mobile (<768px)
├── Single column
├── Stacked components
├── Full-width inputs
├── Scrollable table
└── Touch-optimized buttons
```

## Theme System

```
Light Mode (Default)
├── Background: #f8f9fa
├── Cards: #ffffff
├── Text: #2c3e50
├── Accents: Various colors
└── Borders: #ecf0f1

Dark Mode
├── Background: #0f0f0f
├── Cards: #1e1e1e
├── Text: #ecf0f1
├── Accents: Adjusted for contrast
└── Borders: #2c3e50
```

## Component Props

### SummaryCard
```javascript
{
  title: string        // "Total Balance"
  amount: number       // 2500.50
  icon: string         // "💵"
  type: string         // "balance" | "income" | "expense" | "count"
}
```

### TransactionList
```javascript
{
  transactions: array  // Filtered transaction list
  onDelete: function   // Delete handler
  canDelete: boolean   // Show delete button?
}
```

### AddTransactionForm
```javascript
{
  onAdd: function      // Add transaction handler
}
```

### Header
```javascript
{
  darkMode: boolean         // Current theme
  setDarkMode: function     // Toggle theme
  role: string              // "viewer" | "admin"
  setRole: function         // Change role
}
```

## Performance Considerations

- ✅ Components are memoizable
- ✅ Filtering done at component level (not in loop)
- ✅ Transactions array processed once per render
- ✅ CSS variables avoid recalculation
- ✅ SVG charts only redraw on data change
- ✅ No unnecessary re-renders
- ✅ Event handlers optimized

## Extensibility Points

Easy to add:
- More transaction categories
- Additional insight metrics
- More visualization types
- Local storage persistence
- API integration
- User authentication
- Advanced filtering
- Export functionality
- Budget tracking
- Recurring transactions

---

**Architecture is clean, scalable, and maintainable!** ✨
