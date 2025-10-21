import { Component, OnInit } from '@angular/core';
import { ProductService } from './product.service';
import { Product } from '../models/product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  products: Product[] = [];
  filter = '';
  sortKey: keyof Product = 'name';
  sortAsc = true;
  showAddForm = false;
  newProduct: Product = { id: 0, name: '', description: '', price: 0, createdAt: '' };
  editingProduct: Product | null = null;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe(p => this.products = p);
  }

  filteredProducts() {
    let filtered = this.products;
    if (this.filter) {
      const f = this.filter.toLowerCase();
      filtered = filtered.filter(p =>
        (p.name && p.name.toLowerCase().includes(f))
      );
    }
    return filtered.sort((a, b) => {
      const aVal = a[this.sortKey] ?? '';
      const bVal = b[this.sortKey] ?? '';
      if (aVal < bVal) return this.sortAsc ? -1 : 1;
      if (aVal > bVal) return this.sortAsc ? 1 : -1;
      return 0;
    });
  }

  sort(key: keyof Product) {
    if (this.sortKey === key) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortKey = key;
      this.sortAsc = true;
    }
  }

  addProduct() {
    this.productService.addProduct(this.newProduct).subscribe(() => {
      this.loadProducts();
      this.newProduct = { id: 0, name: '', description: '', price: 0, createdAt: '' };
      this.showAddForm = false;
    });
  }

  edit(product: Product) {
    this.editingProduct = { ...product };
    this.showAddForm = false;
  }

  saveEdit() {
    if (!this.editingProduct) return;
    this.productService.updateProduct(this.editingProduct).subscribe(() => {
      this.loadProducts();
      this.editingProduct = null;
    });
  }

  cancelEdit() {
    this.editingProduct = null;
  }

  delete(id: number) {
    if (confirm('Delete this product?')) {
      this.productService.deleteProduct(id).subscribe(() => this.loadProducts());
    }
  }
}
