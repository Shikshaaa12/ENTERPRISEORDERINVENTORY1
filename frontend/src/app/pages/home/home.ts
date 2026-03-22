import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html'
})
export class HomeComponent implements OnInit {
  totalProducts = 0;
  totalOrders = 0;
  lowStockCount = 0;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadProducts();
    this.loadOrders();
  }

  loadProducts(): void {
    this.http.get<any[]>('https://localhost:7100/api/v1/products').subscribe({
      next: (res) => {
        this.totalProducts = res.length;
        this.lowStockCount = res.filter(x => x.stock <= 3).length;
      },
      error: (err) => {
        console.error('Dashboard products error:', err);
      }
    });
  }

  loadOrders(): void {
    const token = localStorage.getItem('token') || '';

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.get<any[]>('https://localhost:7272/api/v1/orders', { headers }).subscribe({
      next: (res) => {
        this.totalOrders = res.length;
      },
      error: (err) => {
        console.error('Dashboard orders error:', err);
      }
    });
  }
}
