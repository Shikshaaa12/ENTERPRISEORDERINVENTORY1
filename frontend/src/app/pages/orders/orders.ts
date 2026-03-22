import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.html'
})
export class OrdersComponent implements OnInit {
  orderId: number = 0;
  productName: string = 'Laptop';
  quantity: number = 1;

  products: any[] = [];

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
      }
    });
  }

  placeOrder(): void {
    const token = localStorage.getItem('token');

    this.http.post(
      'https://localhost:7272/api/v1/orders',
      {
        orderId: this.orderId,
        productName: this.productName,
        quantity: this.quantity
      },
      {
        headers: {
          Authorization: `Bearer ${token ?? ''}`
        },
        responseType: 'text'
      }
    ).subscribe({
      next: (res) => {
        alert(res || 'Order created and event published');
        this.orderId = 0;
        this.quantity = 1;
      },
      error: (err) => {
        console.error('Order error:', err);
        alert('Order failed');
      }
    });
  }
}
