import { TransactionStatus } from './enums/transaction-status';
export interface Transaction {
  id: number; // long in backend, number in TS
  userId: number;
  amount: number;
  productId: number;
  status: TransactionStatus;
  createdAt: string;
}