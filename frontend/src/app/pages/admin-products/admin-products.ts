import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ToastService } from '../../services/toast.service';
 
@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './admin-products.html',
  styleUrls: ['./admin-products.scss']
})
export class AdminProductsComponent implements OnInit {
  apiUrl = 'http://localhost:5211/api/Inventory';
 
  products: any[] = [];
 
  product = {
    id: 0,
    name: '',
    price: 0,
    stock: 0,
    imageUrl: ''
  };
 
  editMode = false;
 
  constructor(private http: HttpClient,
              private toast:ToastService
  ) {}
 
  ngOnInit(): void {
    this.loadProducts();
  }
 
  loadProducts(): void {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (res) => {
        this.products = res;
      },
      error: () => {
        this.toast.error('Error loading products');
      }
    });
  }
 
  submitForm(): void {
    if (this.editMode) {
      this.updateProduct();
    } else {
      this.addProduct();
    }
  }
 
  addProduct(): void {
    const payload = {
      name: this.product.name,
      price: this.product.price,
      stock: this.product.stock,
      imageUrl: this.product.imageUrl
    };
 
    this.http.post(this.apiUrl, payload).subscribe({
      next: () => {
        this.toast.success('Product Added');
        this.resetForm();
        this.loadProducts();
      },
      error: () => this.toast.error('Add failed')
    });
  }
 
  editProduct(p: any): void {
    this.editMode = true;
    this.product = {
      id: p.id,
      name: p.name,
      price: p.price,
      stock: p.stock,
      imageUrl: p.imageUrl || ''
    };
  }
 
  updateProduct(): void {
    this.http.put(`${this.apiUrl}/${this.product.id}`, this.product).subscribe({
      next: () => {
        this.toast.success('Updated');
        this.resetForm();
        this.loadProducts();
      },
      error: () => this.toast.error('Update failed')
    });
  }
 
  deleteProduct(id: number): void {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => this.loadProducts(),
      error: () => this.toast.error('Delete failed')
    });
  }
 
  resetForm(): void {
    this.product = {
      id: 0,
      name: '',
      price: 0,
      stock: 0,
      imageUrl: ''
    };
    this.editMode = false;
  }
}
 