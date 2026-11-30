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
