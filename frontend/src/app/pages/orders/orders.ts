import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { ToastService } from '../../services/toast.service';
 
@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './orders.html',
  styleUrls: ['./orders.scss']
})
export class OrdersComponent implements OnInit {
  checkoutItems: any[] = [];
  totalAmount: number = 0;
 
  selectedPaymentMethod: string = '';
 
  upiId: string = '';
  cardName: string = '';
  cardNumber: string = '';
  expiry: string = '';
  cvv: string = '';
 
  constructor(private router: Router,
              private toast: ToastService
  ) {}
 
  ngOnInit(): void {
    this.checkoutItems = JSON.parse(localStorage.getItem('checkoutItems') || '[]');
 
    this.totalAmount = this.checkoutItems.reduce((total, item) => {
      return total + (item.price * (item.quantity || 1));
    }, 0);
 
    if (this.checkoutItems.length === 0) {
      this.router.navigate(['/bag']);
    }
  }
 
  selectPaymentMethod(method: string): void {
    this.selectedPaymentMethod = method;
  }
 
  placeFinalOrder(): void {
    if (!this.selectedPaymentMethod) {
      this.toast.info('Please select a payment method');
      return;
    }
 
    if (this.selectedPaymentMethod === 'UPI') {
      if (!this.upiId.trim()) {
        this.toast.info('Please enter UPI ID');
        return;
      }
    }
 
    if (
      this.selectedPaymentMethod === 'Debit Card' ||
      this.selectedPaymentMethod === 'Credit Card'
    ) {
      if (
        !this.cardName.trim() ||
        !this.cardNumber.trim() ||
        !this.expiry.trim() ||
        !this.cvv.trim()
      ) {
        this.toast.info('Please fill all card details');
        return;
      }
    }
 
    const existingOrders = JSON.parse(localStorage.getItem('myOrders') || '[]');
 
    const newOrder = {
      id: Date.now(),
      items: this.checkoutItems,
      totalAmount: this.totalAmount,
      paymentMethod: this.selectedPaymentMethod,
      status: 'Order Placed',
      orderDate: new Date().toLocaleString()
    };
 
    existingOrders.unshift(newOrder);
    localStorage.setItem('myOrders', JSON.stringify(existingOrders));
 
    localStorage.setItem(
      'lastOrder',
      JSON.stringify({
        items: this.checkoutItems,
        totalAmount: this.totalAmount,
        paymentMethod: this.selectedPaymentMethod
      })
    );
 
    localStorage.removeItem('bagItems');
    localStorage.removeItem('checkoutItems');
 
    window.dispatchEvent(new Event('bagUpdated'));
 
    this.router.navigate(['/payment-success']);
  }
}
 