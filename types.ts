
export interface Transaction {
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
}

export interface CategorySummary {
  name: string;
  amount: number;
  percentage: number;
}

export interface FinancialReport {
  summary: {
    totalIncome: number;
    totalExpenses: number;
    netBalance: number;
    currency: string;
    period: string;
    transactionCount: number;
  };
  categories: CategorySummary[];
  transactions: Transaction[];
  insights: string[];
  spendingHabits: string;
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
