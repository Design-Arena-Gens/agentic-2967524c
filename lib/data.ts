import { Transaction, Budget, Category, FinancialGoal } from './types';

export const defaultCategories: Category[] = [
  { id: '1', name: 'Salary', type: 'income', color: '#10b981' },
  { id: '2', name: 'Freelance', type: 'income', color: '#059669' },
  { id: '3', name: 'Investments', type: 'income', color: '#047857' },
  { id: '4', name: 'Housing', type: 'expense', color: '#0d9488' },
  { id: '5', name: 'Transportation', type: 'expense', color: '#0891b2' },
  { id: '6', name: 'Food & Dining', type: 'expense', color: '#0284c7' },
  { id: '7', name: 'Utilities', type: 'expense', color: '#0369a1' },
  { id: '8', name: 'Healthcare', type: 'expense', color: '#075985' },
  { id: '9', name: 'Entertainment', type: 'expense', color: '#1e40af' },
  { id: '10', name: 'Shopping', type: 'expense', color: '#1e3a8a' },
  { id: '11', name: 'Savings', type: 'expense', color: '#14532d' },
];

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'income',
    amount: 5000,
    category: 'Salary',
    date: new Date('2024-10-01'),
    description: 'Monthly Salary',
    notes: 'Regular monthly payment'
  },
  {
    id: '2',
    type: 'expense',
    amount: 1200,
    category: 'Housing',
    date: new Date('2024-10-02'),
    description: 'Rent Payment',
    notes: 'October rent'
  },
  {
    id: '3',
    type: 'expense',
    amount: 85.50,
    category: 'Food & Dining',
    date: new Date('2024-10-05'),
    description: 'Grocery Shopping',
  },
  {
    id: '4',
    type: 'income',
    amount: 750,
    category: 'Freelance',
    date: new Date('2024-10-08'),
    description: 'Web Design Project',
  },
  {
    id: '5',
    type: 'expense',
    amount: 120,
    category: 'Utilities',
    date: new Date('2024-10-10'),
    description: 'Electricity Bill',
  },
  {
    id: '6',
    type: 'expense',
    amount: 65,
    category: 'Transportation',
    date: new Date('2024-10-12'),
    description: 'Gas',
  },
  {
    id: '7',
    type: 'expense',
    amount: 45,
    category: 'Entertainment',
    date: new Date('2024-10-14'),
    description: 'Movie Tickets',
  },
  {
    id: '8',
    type: 'expense',
    amount: 150,
    category: 'Shopping',
    date: new Date('2024-10-15'),
    description: 'Clothing',
  },
];

export const mockBudgets: Budget[] = [
  { id: '1', category: 'Housing', amount: 1300, spent: 1200, month: '2024-10' },
  { id: '2', category: 'Food & Dining', amount: 600, spent: 385.50, month: '2024-10' },
  { id: '3', category: 'Transportation', amount: 200, spent: 165, month: '2024-10' },
  { id: '4', category: 'Utilities', amount: 150, spent: 120, month: '2024-10' },
  { id: '5', category: 'Entertainment', amount: 200, spent: 145, month: '2024-10' },
  { id: '6', category: 'Shopping', amount: 300, spent: 250, month: '2024-10' },
  { id: '7', category: 'Healthcare', amount: 200, spent: 0, month: '2024-10' },
];

export const mockGoals: FinancialGoal[] = [
  {
    id: '1',
    name: 'Emergency Fund',
    targetAmount: 10000,
    currentAmount: 5500,
    deadline: new Date('2025-12-31')
  },
  {
    id: '2',
    name: 'Vacation Fund',
    targetAmount: 3000,
    currentAmount: 1200,
    deadline: new Date('2025-06-01')
  },
  {
    id: '3',
    name: 'New Laptop',
    targetAmount: 2000,
    currentAmount: 800,
    deadline: new Date('2025-03-15')
  },
];
