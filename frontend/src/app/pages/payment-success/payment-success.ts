import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { AuthService } from '../../services/auth.service';
 
@Component({
  selector: 'app-payment-success',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './payment-success.html',
  styleUrls: ['./payment-success.scss']
})
export class PaymentSuccessComponent implements OnInit, OnDestroy {
  orderData: any = null;
  countdown = 5;
  intervalId: any;
 
  timelineSteps = [
    { title: 'Order Confirmed', status: 'done' },
    { title: 'Payment Confirmed', status: 'done' },
    { title: 'Packed', status: 'active' },
    { title: 'Shipped', status: 'upcoming' },
    { title: 'Out for Delivery', status: 'upcoming' }
  ];
 
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}
 
  ngOnInit(): void {
    const data = localStorage.getItem('lastOrder');
 
    if (!data) {
      this.router.navigate(['/home']);
      return;
    }
 
    this.orderData = JSON.parse(data);
 
    const bagKey = this.authService.getUserStorageKey('bagItems');
    const cartKey = this.authService.getUserStorageKey('cartItems');
 
    localStorage.removeItem(bagKey);
    localStorage.removeItem(cartKey);
    window.dispatchEvent(new Event('bagUpdated'));
 
    this.startCountdown();
  }
 
  startCountdown(): void {
    this.intervalId = setInterval(() => {
      this.countdown = this.countdown - 1;
 
      if (this.countdown <= 0) {
        clearInterval(this.intervalId);
        this.router.navigate(['/home']);
      }
    }, 1000);
  }
 
  goHome(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.router.navigate(['/home']);
  }
 
  viewOrders(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.router.navigate(['/my-orders']);
  }
 
  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
 