# 🚀 Quick Setup Guide

## Installation & Running

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Then open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

## 🎮 Testing the Dashboard

### Try Different Modes

**Viewer Mode (Default)**
- View all transactions and analytics
- Try filtering and sorting transactions
- Can't add or delete transactions
- See "Viewer Mode - Read Only" badge

**Admin Mode**
- Switch role via dropdown in header
- Add transactions using the form
- Delete transactions with trash icon
- See "Admin Mode - Full Access" badge

### Interactive Features to Test

1. **Dark Mode**
   - Click moon icon (🌙) in header
   - Click sun icon (☀️) to return to light mode

2. **Filtering & Searching**
   - Search by category or description
   - Filter by transaction type
   - Sort by date or amount

3. **Add Transaction** (Admin mode)
   - Click "+ Add Transaction"
   - Fill in the form
   - New transaction appears at top

4. **Delete Transaction** (Admin mode)
   - Click trash icon (🗑️) on any row
   - Transaction is immediately removed

5. **View Analytics**
   - Check insights section for:
     - Highest spending category
     - Monthly comparison
     - Savings rate
     - Average expense
     - Money tips

## 📊 Mock Data

The dashboard comes pre-loaded with 15 sample transactions including:
- Various income sources (Salary, Freelance)
- Multiple expense categories (Groceries, Utilities, Transport, etc.)
- Mix of amounts and dates
- Realistic descriptions

## 🎨 Customization

### Change Theme Colors
Edit `src/App.css` CSS variables:
```css
:root {
  --primary-color: #3498db;      /* Main blue */
  --secondary-color: #2ecc71;    /* Green for income */
  --danger-color: #e74c3c;       /* Red for expenses */
  --warning-color: #f39c12;      /* Orange */
}
```

### Add More Transactions
Edit `src/data/mockData.js` and add to the array:
```javascript
{ 
  id: 16, 
  date: '2026-03-13', 
  category: 'Gaming', 
  type: 'expense', 
  amount: 45.99, 
  description: 'New game purchase' 
}
```

### Add Categories
Edit `src/components/AddTransactionForm.jsx`:
```javascript
const categories = [
  'Groceries', 
  'Gaming',  // Add here
  'Utilities',
  // ...
];
```

## 🔍 File Navigation

- **Main App**: `src/App.jsx`
- **Global Styles**: `src/App.css`
- **Components**: `src/components/*.jsx`
- **Component Styles**: `src/styles/*.css`
- **Data**: `src/data/mockData.js`
- **Documentation**: `README.md`, `FEATURES.md`

## 💡 Key Features Summary

✨ **Dashboard Overview**
- Summary cards with financial metrics
- Balance trend chart (SVG)
- Spending breakdown by category

📋 **Transactions**
- Complete transaction history
- Smart filtering and searching
- Multiple sort options
- Add/delete in admin mode

📊 **Insights**
- Spending analysis
- Financial metrics
- Money management tips

🎭 **Role-Based Access**
- Viewer: Read-only
- Admin: Full edit access

🌓 **Dark Mode**
- One-click toggle
- Beautiful theme colors
- Works on all screens

📱 **Responsive**
- Desktop (1024px+)
- Tablet (768px-1023px)
- Mobile (<768px)

## 🐛 Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Clear cache and rebuild:**
```bash
rm -r node_modules package-lock.json
npm install
npm run build
```

**Styles not appearing?**
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

## 📚 Documentation

- **README.md** - Complete project documentation
- **FEATURES.md** - Detailed feature list
- **SETUP.md** - This file (getting started)

---

**Questions?** Check README.md for more information!
