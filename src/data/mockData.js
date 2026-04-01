// Mock Transactions Data
export const CATEGORIES = [
  "Food & Dining",
  "Shopping",
  "Travel",
  "Entertainment",
  "Healthcare",
  "Utilities",
  "Education",
  "Salary",
  "Freelance",
  "Investments",
];

export const mockTransactions = [
  { id: 1, date: "2026-03-01", description: "Monthly Salary", amount: 5000, category: "Salary", type: "income" },
  { id: 2, date: "2026-03-02", description: "Netflix Subscription", amount: 15, category: "Entertainment", type: "expense" },
  { id: 3, date: "2026-03-03", description: "Grocery Store", amount: 120, category: "Food & Dining", type: "expense" },
  { id: 4, date: "2026-03-05", description: "Freelance Project", amount: 800, category: "Freelance", type: "income" },
  { id: 5, date: "2026-03-07", description: "Electric Bill", amount: 85, category: "Utilities", type: "expense" },
  { id: 6, date: "2026-03-08", description: "Restaurant Dinner", amount: 65, category: "Food & Dining", type: "expense" },
  { id: 7, date: "2026-03-10", description: "Amazon Shopping", amount: 210, category: "Shopping", type: "expense" },
  { id: 8, date: "2026-03-12", description: "Doctor Visit", amount: 150, category: "Healthcare", type: "expense" },
  { id: 9, date: "2026-03-14", description: "Online Course", amount: 49, category: "Education", type: "expense" },
  { id: 10, date: "2026-03-15", description: "Flight Ticket", amount: 320, category: "Travel", type: "expense" },
  { id: 11, date: "2026-03-16", description: "Stock Dividend", amount: 200, category: "Investments", type: "income" },
  { id: 12, date: "2026-03-17", description: "Coffee Shop", amount: 28, category: "Food & Dining", type: "expense" },
  { id: 13, date: "2026-03-19", description: "Gym Membership", amount: 40, category: "Healthcare", type: "expense" },
  { id: 14, date: "2026-03-20", description: "New Shoes", amount: 95, category: "Shopping", type: "expense" },
  { id: 15, date: "2026-03-21", description: "Internet Bill", amount: 60, category: "Utilities", type: "expense" },
  { id: 16, date: "2026-03-22", description: "Book Store", amount: 35, category: "Education", type: "expense" },
  { id: 17, date: "2026-03-24", description: "Movie Night", amount: 25, category: "Entertainment", type: "expense" },
  { id: 18, date: "2026-03-25", description: "Freelance Design", amount: 450, category: "Freelance", type: "income" },
  { id: 19, date: "2026-03-27", description: "Hotel Stay", amount: 180, category: "Travel", type: "expense" },
  { id: 20, date: "2026-03-28", description: "Supermarket", amount: 95, category: "Food & Dining", type: "expense" },
  { id: 21, date: "2026-02-01", description: "Monthly Salary", amount: 5000, category: "Salary", type: "income" },
  { id: 22, date: "2026-02-03", description: "Electricity Bill", amount: 78, category: "Utilities", type: "expense" },
  { id: 23, date: "2026-02-05", description: "Restaurant", amount: 55, category: "Food & Dining", type: "expense" },
  { id: 24, date: "2026-02-07", description: "Freelance Work", amount: 600, category: "Freelance", type: "income" },
  { id: 25, date: "2026-02-10", description: "Clothing Store", amount: 130, category: "Shopping", type: "expense" },
  { id: 26, date: "2026-02-12", description: "Concert Tickets", amount: 90, category: "Entertainment", type: "expense" },
  { id: 27, date: "2026-02-14", description: "Valentine Dinner", amount: 110, category: "Food & Dining", type: "expense" },
  { id: 28, date: "2026-02-16", description: "Stock Investment", amount: 300, category: "Investments", type: "expense" },
  { id: 29, date: "2026-02-18", description: "Medical Checkup", amount: 80, category: "Healthcare", type: "expense" },
  { id: 30, date: "2026-02-20", description: "Udemy Course", amount: 19, category: "Education", type: "expense" },
  { id: 31, date: "2026-02-22", description: "Weekend Trip", amount: 250, category: "Travel", type: "expense" },
  { id: 32, date: "2026-02-25", description: "Bonus Payment", amount: 1000, category: "Salary", type: "income" },
  { id: 33, date: "2026-01-01", description: "Monthly Salary", amount: 5000, category: "Salary", type: "income" },
  { id: 34, date: "2026-01-04", description: "New Year Dinner", amount: 140, category: "Food & Dining", type: "expense" },
  { id: 35, date: "2026-01-06", description: "Electricity Bill", amount: 90, category: "Utilities", type: "expense" },
  { id: 36, date: "2026-01-08", description: "Freelance Project", amount: 700, category: "Freelance", type: "income" },
  { id: 37, date: "2026-01-10", description: "Electronics Store", amount: 400, category: "Shopping", type: "expense" },
  { id: 38, date: "2026-01-15", description: "Insurance Premium", amount: 200, category: "Healthcare", type: "expense" },
  { id: 39, date: "2026-01-18", description: "Spotify Premium", amount: 10, category: "Entertainment", type: "expense" },
  { id: 40, date: "2026-01-22", description: "Stock Dividend", amount: 150, category: "Investments", type: "income" },
];

export const getBalanceTrend = (transactions) => {
  const months = {};
  transactions.forEach((t) => {
    const month = t.date.substring(0, 7);
    if (!months[month]) months[month] = { income: 0, expense: 0 };
    if (t.type === "income") months[month].income += t.amount;
    else months[month].expense += t.amount;
  });
  return Object.entries(months)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month: new Date(month + "-02").toLocaleString("default", { month: "short", year: "2-digit" }),
      income: data.income,
      expense: data.expense,
      balance: data.income - data.expense,
    }));
};

export const getCategoryBreakdown = (transactions) => {
  const cats = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      cats[t.category] = (cats[t.category] || 0) + t.amount;
    });
  return Object.entries(cats)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};
