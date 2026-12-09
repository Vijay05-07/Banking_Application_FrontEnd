export interface Transaction {
  id: string | number;
  accountNumber?: string;
  transactionType: string;
  amount: number;
  currency: string;
  description?: string;
  status: string;
  createdAt: string;
  updatedAt?: string;
}

export interface TransactionPageResponse {
  content: Transaction[];
  totalPages: number;
  totalElements: number;
  number?: number;
  size?: number;
}
export interface TransactionSummary {
  totalDeposits: number;
  totalExpenses: number;
}

export interface MonthlyTransactionAnalytics {
  month: string;
  income: number;
  expenses: number;
}
export interface RecentTransaction {
  reference: string;
  type: string;
  status: string;
  sourceAccount: string | null;
  destinationAccount: string | null;
  amount: number;
  currency: string;
  failureReason: string | null;
  createdAt: string;
  updatedAt: string;
}

export type recentTransactionResponse = RecentTransaction[];
