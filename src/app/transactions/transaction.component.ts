import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TransactionService } from "./transaction.service";
import { Transaction } from "../models/transaction";
import { TransactionStatus } from "../models/enums/transaction-status";
import { User } from "../models/user";
import { Product } from "../models/product";

@Component({
  selector: "app-transaction",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./transaction.component.html",
  styleUrls: ["./transaction.component.scss"],
})
export class TransactionComponent implements OnInit {
  transactions: Transaction[] = [];
  filter: string = "";
  sortKey: keyof Transaction = "createdAt";
  sortAsc: boolean = true;
  users: User[] = []; // to populate user dropdown
  products: Product[] = []; // to populate product dropdown

  editingTransaction: Transaction | null = null;
  newTransaction: Transaction = {
    id: 0,
    userId: 0,
    productId: 0,
    amount: 0,
    status: TransactionStatus.Pending,
    createdAt: new Date().toISOString(),
  };
  TransactionStatus = TransactionStatus; // to use enum in template

  showAddForm: boolean = false;

  constructor(private transactionService: TransactionService) {}

  ngOnInit() {
    this.loadTransactions();
  }

  loadTransactions() {
    this.transactionService.getTransactions().subscribe((t) => (this.transactions = t));
  }

  filteredTransactions() {
    let filtered = this.transactions;
    if (this.filter) {
      const f = this.filter.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          (t.userId && t.userId.toString().includes(f)) ||
          (t.productId && t.productId.toString().includes(f)) ||
          (t.status && t.status.toString().includes(f))
      );
    }

    return filtered.sort((a, b) => {
      const aVal = a[this.sortKey] ?? "";
      const bVal = b[this.sortKey] ?? "";
      if (aVal < bVal) return this.sortAsc ? -1 : 1;
      if (aVal > bVal) return this.sortAsc ? 1 : -1;
      return 0;
    });
  }

  sort(key: keyof Transaction) {
    if (this.sortKey === key) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortKey = key;
      this.sortAsc = true;
    }
  }

  edit(transaction: Transaction) {
    this.editingTransaction = { ...transaction };
    this.showAddForm = false;
  }

  cancelEdit() {
    this.editingTransaction = null;
  }

  saveEdit() {
    if (!this.editingTransaction) return;
    this.transactionService.updateTransaction(this.editingTransaction.id, this.editingTransaction).subscribe(() => {
      this.editingTransaction = null;
      this.loadTransactions();
    });
  }

  addTransaction() {
    const payload = {
      userId: Number(this.newTransaction.userId),
      productId: Number(this.newTransaction.productId),
      amount: Number(this.newTransaction.amount),
      status: this.newTransaction.status
    };
    this.transactionService.addTransaction(payload).subscribe(() => {
      this.newTransaction = {
        id: 0,
        userId: 0,
        productId: 0,
        amount: 0,
        status: TransactionStatus.Pending,
        createdAt: new Date().toISOString(),
      };
      this.showAddForm = false;
      this.loadTransactions();
    });
  }

  delete(id: number) {
    if (confirm("Delete this transaction?")) {
      this.transactionService.deleteTransaction(id).subscribe(() => this.loadTransactions());
    }
  }
}
