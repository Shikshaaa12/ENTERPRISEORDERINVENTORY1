import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-orders.html'
})
export class MyOrdersComponent implements OnInit {
  orders: any[] = [];

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    const token = localStorage.getItem('token') || '';

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.get<any[]>('https://localhost:7272/api/v1/orders', { headers })
      .subscribe({
        next: (res) => {
          alert(JSON.stringify(res));
          this.orders = [...res];
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('MY ORDERS ERROR:', err);
          alert('Failed to load orders');
        }
      });
  }
}
