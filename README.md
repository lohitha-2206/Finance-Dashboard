# 💰 Finance Dashboard

A modern, interactive finance dashboard UI built with React and Vite. Track your financial activity, visualize spending patterns, and get actionable insights all in one place.

## ✨ Features

### Dashboard Overview
- **Summary Cards**: Display total balance, income, expenses, and transaction count
- **Balance Trend Chart**: SVG-based line chart showing balance progression over time
- **Spending Breakdown**: Visual breakdown of expenses by category with percentage allocation

### Transactions Section
- **Transaction List**: Comprehensive table view with date, category, description, type, and amount
- **Search & Filter**: 
  - Search by category or description
  - Filter by transaction type (All, Income, Expense)
  - Sort by date or amount (ascending/descending)
- **Add Transaction** (Admin only): Form to add new income or expense entries
- **Delete Transactions** (Admin only): Remove transactions with one click

### Insights & Analytics
- **Highest Spending Category**: Identifies your top spending category
- **Monthly Comparison**: Compares spending trends between months
- **Savings Rate**: Calculates percentage of income saved
- **Average Expense**: Shows average spending per transaction
- **Financial Tips**: Practical suggestions for better money management

### Role-Based Access Control
- **Viewer Mode**: Read-only access to all data
- **Admin Mode**: Full access including add/edit/delete transactions
- **Easy Role Switching**: Dropdown selector in header

### Design Features
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd Finance_Dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
Finance_Dashboard/
├── src/
│   ├── components/           # React components
│   │   ├── Header.jsx       # Navigation and role/theme toggle
│   │   ├── DashboardOverview.jsx  # Main dashboard with summary
│   │   ├── SummaryCard.jsx  # Individual summary card
│   │   ├── BalanceTrend.jsx # Balance trend chart
│   │   ├── SpendingBreakdown.jsx  # Category spending chart
│   │   ├── TransactionsSection.jsx # Transactions container
│   │   ├── TransactionList.jsx    # Transaction table
│   │   ├── AddTransactionForm.jsx # Add transaction form
│   │   └── InsightsSection.jsx    # Insights and analytics
│   ├── data/
│   │   └── mockData.js       # Mock data and utility functions
│   ├── styles/               # Component-specific CSS
│   │   ├── Header.css
│   │   ├── SummaryCard.css
│   │   ├── DashboardOverview.css
│   │   ├── BalanceTrend.css
│   │   ├── SpendingBreakdown.css
│   │   ├── TransactionsSection.css
│   │   ├── TransactionList.css
│   │   ├── AddTransactionForm.css
│   │   └── InsightsSection.css
│   ├── App.jsx              # Main app component with state management
│   ├── App.css              # Global styles and theme variables
│   ├── index.css            # Global CSS reset
│   └── main.jsx             # React entry point
├── public/                   # Static assets
├── package.json             # Project dependencies
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🎨 Design & Architecture

### State Management
The application uses React Hooks for state management:
- **App-level state**: Transactions, role, dark mode, filters
- **Local component state**: Form inputs and UI toggles
- **Persistence** (optional enhancement): Transactions/role/theme saved to `localStorage`

### Styling Approach
- **CSS Custom Properties (Variables)**: For consistent theming
- **Light & Dark Mode**: Automatic theme switching with CSS variables
- **Responsive Grid Layouts**: Using CSS Grid and Flexbox
- **Component-scoped CSS**: Each component has its own CSS file

### Key Components

#### Header Component
Controls navigation, role switching, and theme toggle. Displays current role status.

#### DashboardOverview Component
Shows summary cards and visualizations. Calculates financial summary from transaction data.

#### TransactionsSection Component
Manages transaction display with filtering, searching, and sorting. Handles admin actions like adding/deleting transactions.

#### InsightsSection Component
Analyzes transaction data to provide meaningful financial insights and recommendations.

### Utilities (mockData.js)
- `mockTransactions`: Pre-loaded sample transaction data
- `calculateSummary()`: Calculates total income, expenses, and balance
- `getChartData()`: Processes transactions for trend visualization
- `getCategorySpending()`: Aggregates spending by category

## 🎯 How to Use

### Switching Roles
1. Click the role dropdown in the header (top-right)
2. Choose between **Viewer** (read-only) or **Admin** (full access)
3. When in Admin mode, you'll see "Add Transaction" button

### Adding Transactions (Admin Only)
1. Click "+ Add Transaction" button
2. Fill in the form:
   - **Date**: Transaction date
   - **Type**: Income or Expense
   - **Amount**: Transaction amount
   - **Category**: Transaction category
   - **Description**: Optional description
3. Click "Add Transaction"

### Filtering & Searching
- Use the **search bar** to find transactions by category or description
- Use the **type filter** to show only income, expenses, or all
- Use the **sort dropdown** to sort by date or amount

### Dark Mode
- Click the moon icon (🌙) in the header to enable dark mode
- Click the sun icon (☀️) to return to light mode

### Deleting Transactions (Admin Only)
- Click the 🗑️ icon in the transaction row
- Transaction will be immediately removed

## 📊 Data Visualization

### Balance Trend Chart
- **Type**: SVG line chart
- **Shows**: Balance progression over time
- **Interactive**: Displays latest balance value

### Spending Breakdown Chart
- **Type**: Horizontal bar chart
- **Shows**: Expense breakdown by category with percentages
- **Visual**: Color-coded bars for each category

## 🛠️ Technologies Used

- **React 19.2**: UI library
- **Vite 8**: Build tool and dev server
- **CSS3**: Styling with variables and animations
- **SVG**: Data visualization
- **JavaScript ES6+**: Modern JavaScript

## 🔧 Customization

### Adding More Mock Data
Edit `src/data/mockData.js` to add or modify transaction data:

```javascript
export const mockTransactions = [
  { 
    id: 16, 
    date: '2026-03-13', 
    category: 'Custom Category', 
    type: 'expense', 
    amount: 100.00, 
    description: 'Custom description' 
  },
  // ... more transactions
];
```

### Modifying Colors & Theme
Edit CSS variables in `src/App.css`:

```css
:root {
  --primary-color: #3498db;
  --secondary-color: #2ecc71;
  --danger-color: #e74c3c;
  /* ... more variables */
}
```

### Adding New Categories
Update the categories array in `src/components/AddTransactionForm.jsx`:

```javascript
const categories = [
  'Groceries', 
  'Custom Category', 
  // ... more categories
];
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px

## ♿ Accessibility

- Semantic HTML structure
- Proper form labels and inputs
- Keyboard navigation support
- Color contrast compliance
- ARIA attributes where needed

## 📝 Future Enhancement Ideas

- **Budget Tracking**: Set and monitor budgets per category
- **Recurring Transactions**: Add support for recurring income/expenses
- **Export**: Export data as CSV/JSON
- **Charts Library**: Integrate Chart.js or D3.js for advanced visualizations
- **Backend Integration**: Connect to a real API
- **User Authentication**: Add login/signup functionality
- **Mobile App**: React Native version
- **Notifications**: Alert users about spending limits
- **Advanced Analytics**: Trend analysis, projections

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Acknowledgments

Built as a finance dashboard UI assignment demonstrating:
- React component architecture
- State management with hooks
- Responsive design principles
- Role-based access control concepts
- Financial data visualization
- Modern CSS practices

---

**Created**: April 2, 2026  
**Last Updated**: April 2, 2026

For questions or suggestions, feel free to reach out!
