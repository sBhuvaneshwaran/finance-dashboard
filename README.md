# 💰 FinTrack - Premium Finance Dashboard

A clean, interactive, and responsive finance dashboard built with React. This application provides a comprehensive overview of your financial health, transaction history, and spending insights.

## 🚀 Getting Started

This project was built using Create React App. To get started:

1.  **Navigate to the project directory**:
    ```bash
    cd finance-dashboard
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start the development server**:
    ```bash
    npm start
    ```
    The app will open at [http://localhost:3000](http://localhost:3000).

## ✨ Features

- **Dashboard**: Summary tiles for Balance, Income, Expenses, and Savings Rate with real-time percentage changes.
- **Charts**: 
  - **Balance Trend**: Area chart showing Income vs Expenses over time.
  - **Spending Breakdown**: Donut chart showing expense distribution by category.
- **Transactions**: 
  - Full CRUD support for **Admin** role.
  - Search by description or category.
  - Filters for transaction type (Income/Expense) and categories.
  - Sorting by Date and Amount.
  - CSV Export.
- **Insights**: Key financial metrics, top spending categories, and monthly comparisons.
- **RBAC**: Integrated Role Switcher (Admin/Viewer) to toggle management features.
- **UI/UX**: Dark Mode support, glassmorphic design, and mobile-responsive layout.

## 🛠️ Technology Stack

- **Frontend**: React (Hooks, Context API)
- **Routing**: React Router v7
- **Charts**: Recharts
- **Icons**: Emoji-based (lightweight & universal)
- **Styling**: Modern Vanilla CSS with Variables
