export type ExpenseCategory =
  | 'Housing'
  | 'Groceries'
  | 'Transportation'
  | 'Healthcare'
  | 'Utilities'
  | 'Dining & Leisure'
  | 'Education'
  | 'Personal'
  | 'Savings'
  | 'Miscellaneous';

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // YYYY-MM-DD
  notes?: string;
  createdAt: number;
}

export interface Budget {
  category: ExpenseCategory;
  monthlyLimit: number;
}

export interface SpendingSummary {
  category: ExpenseCategory;
  spent: number;
  limit: number;
  remaining: number;
  percentUsed: number;
}
