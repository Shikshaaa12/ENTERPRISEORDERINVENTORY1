import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-products.html'
})
export class AdminProductsComponent implements OnInit {
  products: any[] = [];

  selectedId: number | null = null;
  name = '';
  price = 0;
  stock = 0;
  imageUrl = '';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.http.get<any[]>('https://localhost:7100/api/v1/products').subscribe({
      next: (res) => {
        this.products = res;
      },
      error: (err) => {
        console.error('Load products error:', err);
        alert('Failed to load products');
      }
    });
  }

  addProduct(): void {
    const token = localStorage.getItem('token') || '';

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.post<any>(
      'https://localhost:7100/api/v1/products',
      {
        name: this.name,
        price: this.price,
        stock: this.stock,
        imageUrl: this.imageUrl
      },
      { headers }
    ).subscribe({
      next: () => {
        alert('Product added successfully');
        this.resetForm();
        this.loadProducts();
      },
      error: (err) => {
        console.error('Add product error:', err);
        alert('Failed to add product');
      }
    });
  }

  selectProduct(product: any): void {
    this.selectedId = product.id;
    this.name = product.name;
    this.price = product.price;
    this.stock = product.stock;
    this.imageUrl = product.imageUrl || '';
  }

  updateProduct(): void {
    if (this.selectedId === null) return;

    const token = localStorage.getItem('token') || '';

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.put<any>(
      `https://localhost:7100/api/v1/products/${this.selectedId}`,
      {
        name: this.name,
        price: this.price,
        stock: this.stock,
        imageUrl: this.imageUrl
      },
      { headers }
    ).subscribe({
      next: () => {
        alert('Product updated successfully');
        this.resetForm();
        this.loadProducts();
      },
      error: (err) => {
        console.error('Update product error:', err);
        alert('Failed to update product');
      }
    });
  }

  deleteProduct(id: number): void {
    const confirmed = confirm('Are you sure you want to delete this product?');
    if (!confirmed) return;

    const token = localStorage.getItem('token') || '';

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.delete(
      `https://localhost:7100/api/v1/products/${id}`,
      { headers, responseType: 'text' }
    ).subscribe({
      next: (res) => {
        alert(res || 'Product deleted successfully');
        if (this.selectedId === id) {
          this.resetForm();
        }
        this.loadProducts();
      },
      error: (err) => {
        console.error('Delete product error:', err);
        alert('Failed to delete product');
      }
    });
  }

  cancelEdit(): void {
    this.resetForm();
  }

  private resetForm(): void {
    this.selectedId = null;
    this.name = '';
    this.price = 0;
    this.stock = 0;
    this.imageUrl = '';
  }
}
