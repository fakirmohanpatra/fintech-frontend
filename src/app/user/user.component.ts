import { Component, OnInit } from '@angular/core';
import { User } from '../models/user';
import { UserService } from './user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {
  users: User[] = [];
  editUser: User | null = null;

  // state for filtering & sorting
  filter: string = '';
  sortKey: keyof User = 'name';
  sortAsc: boolean = true;

  // state for add form
  showAddForm: boolean = false;
  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe(u => (this.users = u));
  }

  filteredUsers() {
    let filtered = this.users;
    if (this.filter) {
      const f = this.filter.toLowerCase();
      filtered = filtered.filter(
        u =>
          (u.name && u.name.toLowerCase().includes(f)) ||
          (u.email && u.email.toLowerCase().includes(f))
      );
    }
    return filtered.sort((a, b) => {
      const aVal = (a as any)[this.sortKey] ?? '';
      const bVal = (b as any)[this.sortKey] ?? '';
      if (aVal < bVal) return this.sortAsc ? -1 : 1;
      if (aVal > bVal) return this.sortAsc ? 1 : -1;
      return 0;
    });
  }

  sort(key: keyof User) {
    if (this.sortKey === key) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortKey = key;
      this.sortAsc = true;
    }
  }

  startEdit(user: User) {
    this.editUser = { ...user };
    this.showAddForm = false;
  }

  cancelEdit() {
    this.editUser = null;
  }

  saveEdit() {
    if (!this.editUser?.name.trim() || !this.editUser?.email.trim()) return;
    this.userService.updateUser(this.editUser).subscribe(() => {
      this.editUser = null;
      this.loadUsers();
    });
  }

  add() {
    if (!this.name.trim() || !this.email.trim() || !this.password.trim()) return;
    this.userService
      .createUser({ name: this.name, email: this.email, password: this.password } as User)
      .subscribe(() => {
        this.name = '';
        this.email = '';
        this.password = '';
        this.showAddForm = false;
        this.loadUsers();
      });
  }

  delete(id: number) {
    if (confirm('Delete this user?')) {
      this.userService.deleteUser(id).subscribe(() => this.loadUsers());
    }
  }
}
