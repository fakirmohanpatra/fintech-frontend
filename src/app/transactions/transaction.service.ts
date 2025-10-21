import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { Transaction } from '../models/transaction';
import { TransactionStatus } from '../models/enums/transaction-status';

@Injectable({ providedIn: 'root' })
export class TransactionService{

    private baseUrl = environment.apiUrl + '/transactions'; // backend port

    constructor(private http: HttpClient) { }

    getTransactions(): Observable<Transaction[]> {
        return this.http.get<Transaction[]>(this.baseUrl);
    }

    addTransaction(transaction: CreateTransactionRequest): Observable<Transaction> {
        return this.http.post<Transaction>(this.baseUrl, transaction);
    }

    updateTransaction(id: number, transaction: UpdateTransactionRequest): Observable<Transaction> {
        return this.http.put<Transaction>(`${this.baseUrl}/${id}`, transaction);
    }

    deleteTransaction(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    getFilteredTransactions(startDate: string, endDate: string): Observable<Transaction[]> {
        return this.http.get<Transaction[]>(`${this.baseUrl}/filter`, { params: { startDate, endDate } });
    }

    // Analytics
    private analyticsBaseUrl = environment.apiUrl + '/Analytics';

    getDailyTransactions(): Observable<{ date: string; totalAmount: number; transactionCount: number }[]> {
        return this.http.get<{ date: string; totalAmount: number; transactionCount: number }[]>(`${this.analyticsBaseUrl}/transactions/daily`);
    }

    getMonthlyTransactions(): Observable<{ year: number; month: string; totalAmount: number; transactionCount: number }[]> {
        return this.http.get<{ year: number; month: string; totalAmount: number; transactionCount: number }[]>(`${this.analyticsBaseUrl}/transactions/monthly`);
    }

    getUsersCount(): Observable<number> {
        return this.http.get<{ totalUsers: number }>(`${this.analyticsBaseUrl}/users/count`)
        .pipe(map(res => res.totalUsers));
    }

    getRevenues(): Observable<number> {
        return this.http.get<{ totalRevenue: number }>(`${this.analyticsBaseUrl}/revenue`)
        .pipe(map(res => res.totalRevenue));
    }

    getUserSpending(userId: number): Observable<number> {
        return this.http.get<{ totalSpending: number }>(`${this.analyticsBaseUrl}/user-spending/${userId}`)
        .pipe(map(res => res.totalSpending));
    }
}

export interface CreateTransactionRequest {
  userId: number;
  productId: number;
  amount: number;
  status: TransactionStatus;
}

export interface UpdateTransactionRequest {
  userId: number;
  productId: number;
  amount: number;
  status: TransactionStatus;
}