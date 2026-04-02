export const mockTransactions = [
  { id: 1, date: '2026-03-28', category: 'Groceries', type: 'expense', amount: 125.50, description: 'Weekly grocery shopping' },
  { id: 2, date: '2026-03-27', category: 'Utilities', type: 'expense', amount: 89.99, description: 'Monthly electricity bill' },
  { id: 3, date: '2026-03-26', category: 'Entertainment', type: 'expense', amount: 45.00, description: 'Movie tickets' },
  { id: 4, date: '2026-03-25', category: 'Transport', type: 'expense', amount: 15.00, description: 'Gas' },
  { id: 5, date: '2026-03-24', category: 'Salary', type: 'income', amount: 3500.00, description: 'Monthly salary' },
  { id: 6, date: '2026-03-23', category: 'Dining', type: 'expense', amount: 62.30, description: 'Dinner at restaurant' },
  { id: 7, date: '2026-03-22', category: 'Healthcare', type: 'expense', amount: 120.00, description: 'Doctor visit' },
  { id: 8, date: '2026-03-21', category: 'Shopping', type: 'expense', amount: 200.00, description: 'Clothing purchase' },
  { id: 9, date: '2026-03-20', category: 'Freelance', type: 'income', amount: 500.00, description: 'Project payment' },
  { id: 10, date: '2026-03-19', category: 'Subscriptions', type: 'expense', amount: 25.99, description: 'Streaming service' },
  { id: 11, date: '2026-03-18', category: 'Groceries', type: 'expense', amount: 98.75, description: 'Groceries' },
  { id: 12, date: '2026-03-17', category: 'Transport', type: 'expense', amount: 50.00, description: 'Uber rides' },
  { id: 13, date: '2026-03-16', category: 'Entertainment', type: 'expense', amount: 35.00, description: 'Concert tickets' },
  { id: 14, date: '2026-03-15', category: 'Salary', type: 'income', amount: 3500.00, description: 'Bonus' },
  { id: 15, date: '2026-03-14', category: 'Insurance', type: 'expense', amount: 150.00, description: 'Car insurance' },
];

export const getChartData = (transactions) => {
  // Calculate balance trend over time
  let balance = 0;
  const trend = [];
  
  [...transactions].reverse().forEach(t => {
    if (t.type === 'income') {
      balance += t.amount;
    } else {
      balance -= t.amount;
    }
    trend.push({ date: t.date, balance });
  });
  
  return trend;
};

export const getCategorySpending = (transactions) => {
  // Group by category
  const categoryMap = {};
  
  transactions.forEach(t => {
    if (t.type === 'expense') {
      if (!categoryMap[t.category]) {
        categoryMap[t.category] = 0;
      }
      categoryMap[t.category] += t.amount;
    }
  });
  
  return Object.entries(categoryMap).map(([category, amount]) => ({
    category,
    amount,
  }));
};

export const calculateSummary = (transactions) => {
  let totalIncome = 0;
  let totalExpenses = 0;
  
  transactions.forEach(t => {
    if (t.type === 'income') {
      totalIncome += t.amount;
    } else {
      totalExpenses += t.amount;
    }
  });
  
  return {
    balance: totalIncome - totalExpenses,
    income: totalIncome,
    expenses: totalExpenses,
  };
};
