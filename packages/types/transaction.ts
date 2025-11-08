export type TransactionType = 'deposit' | 'withdrawal' | 'loan' | 'payment';
export type TransactionStatus = 'pending' | 'completed' | 'failed';

export interface Transaction {
  id: string;
  user_id: string;
  type: TransactionType;
  amount: number;
  description: string | null;
  status: TransactionStatus | string | null;
  transaction_date: string;
  reference_number: string | null;
  created_at: string;
  updated_at: string | null;
  balance: number | null;
  admin_notes: string | null;
  approved_by: string | null;
}

export interface TransactionFilters {
  type?: TransactionType;
  startDate?: string;
  endDate?: string;
}