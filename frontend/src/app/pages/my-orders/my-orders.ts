import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { ToastService } from '../../services/toast.service';
import { AuthService } from '../../services/auth.service';
 
@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './my-orders.html',
  styleUrls: ['./my-orders.scss'],
  providers: [DatePipe]
})
export class MyOrdersComponent implements OnInit {
  orders: any[] = [];
 
  selectedCancelIndex: number | null = null;
  selectedExchangeIndex: number | null = null;
  selectedReturnIndex: number | null = null;
 
  cancelReason: string = '';
  exchangeReason: string = '';
  returnReason: string = '';
 
  constructor(
    private toast: ToastService,
    private datePipe: DatePipe,
    private authService: AuthService
  ) {}
 
  ngOnInit(): void {
    this.loadOrders();
  }
 
  loadOrders(): void {
    const ordersKey = this.authService.getUserStorageKey('orders');
    const lastOrderKey = this.authService.getUserStorageKey('lastOrder');
 
    const savedOrders = JSON.parse(localStorage.getItem(ordersKey) || '[]');
    const lastOrder = localStorage.getItem(lastOrderKey);
 
    if (savedOrders.length === 0 && lastOrder) {
      const parsedLastOrder = JSON.parse(lastOrder);
 
      const migratedOrder = {
        id: parsedLastOrder.id || 'ORD' + Date.now(),
        items: parsedLastOrder.items || [],
        totalAmount: parsedLastOrder.totalAmount || 0,
        paymentMethod: parsedLastOrder.paymentMethod || 'Cash on Delivery',
        orderDate:
          parsedLastOrder.orderDate ||
          this.datePipe.transform(new Date(), 'dd MMM yyyy, hh:mm a'),
        status: parsedLastOrder.status || 'Placed',
        cancellationReason: '',
        cancelledAt: '',
        exchangeReason: '',
        exchangedAt: '',
        returnReason: '',
        returnedAt: '',
        estimatedDelivery:
          parsedLastOrder.estimatedDelivery ||
          this.datePipe.transform(
            new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            'dd MMM yyyy'
          ),
        deliveredDate: parsedLastOrder.deliveredDate || '',
        exchangeWindowDays: parsedLastOrder.exchangeWindowDays || 15
      };
 
      this.orders = [migratedOrder];
      localStorage.setItem(ordersKey, JSON.stringify(this.orders));
      this.syncOrdersToAdmin();
    } else {
      this.orders = savedOrders.map((order: any) => ({
        cancellationReason: order.cancellationReason || '',
        cancelledAt: order.cancelledAt || '',
        exchangeReason: order.exchangeReason || '',
        exchangedAt: order.exchangedAt || '',
        returnReason: order.returnReason || '',
        returnedAt: order.returnedAt || '',
        estimatedDelivery: order.estimatedDelivery || '',
        deliveredDate: order.deliveredDate || '',
        exchangeWindowDays: order.exchangeWindowDays || 15,
        ...order
      }));
    }
 
    this.orders = [...this.orders].reverse();
  }
 
  persistOrders(): void {
    const ordersKey = this.authService.getUserStorageKey('orders');
    const originalOrders = [...this.orders].reverse();
    localStorage.setItem(ordersKey, JSON.stringify(originalOrders));
    this.syncOrdersToAdmin();
  }
 
  syncOrdersToAdmin(): void {
    const allAdminOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const userOrdersInOriginalOrder = [...this.orders].reverse();
 
    userOrdersInOriginalOrder.forEach((userOrder: any) => {
      const adminIndex = allAdminOrders.findIndex(
        (adminOrder: any) => adminOrder.id === userOrder.id
      );
 
      if (adminIndex !== -1) {
        allAdminOrders[adminIndex] = {
          ...allAdminOrders[adminIndex],
          ...userOrder
        };
      } else {
        allAdminOrders.push({ ...userOrder });
      }
    });
 
    localStorage.setItem('orders', JSON.stringify(allAdminOrders));
  }
 
  getTotalItems(order: any): number {
    return (order.items || []).reduce((total: number, item: any) => {
      return total + (item.quantity || 1);
    }, 0);
  }
 
  getStatusClass(status: string): string {
    return (status || '').toLowerCase().replace(/\s+/g, '-');
  }
 
  closeAllActionBoxes(): void {
    this.selectedCancelIndex = null;
    this.selectedExchangeIndex = null;
    this.selectedReturnIndex = null;
 
    this.cancelReason = '';
    this.exchangeReason = '';
    this.returnReason = '';
  }
 
  openCancelBox(index: number): void {
    this.closeAllActionBoxes();
    this.selectedCancelIndex = index;
  }
 
  openExchangeBox(index: number): void {
    this.closeAllActionBoxes();
    this.selectedExchangeIndex = index;
  }
 
  openReturnBox(index: number): void {
    this.closeAllActionBoxes();
    this.selectedReturnIndex = index;
  }
 
  canCancel(order: any): boolean {
    return order.status === 'Placed' || order.status === 'Shipped';
  }
 
  getDeliveredDate(order: any): Date | null {
    if (!order.deliveredDate) {
      return null;
    }
 
    const d = new Date(order.deliveredDate);
    return isNaN(d.getTime()) ? null : d;
  }
 
  canExchangeOrReturn(order: any): boolean {
    if (order.status !== 'Delivered') {
      return false;
    }
 
    const deliveredDate = this.getDeliveredDate(order);
    if (!deliveredDate) {
      return false;
    }
 
    const diffMs = Date.now() - deliveredDate.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
 
    return diffDays <= (order.exchangeWindowDays || 15);
  }
 
  getRemainingWindowDays(order: any): number {
    const deliveredDate = this.getDeliveredDate(order);
    if (!deliveredDate) {
      return 0;
    }
 
    const diffMs = Date.now() - deliveredDate.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const remaining = (order.exchangeWindowDays || 15) - diffDays;
 
    return remaining > 0 ? remaining : 0;
  }
 
  cancelOrder(index: number): void {
    if (!this.cancelReason.trim()) {
      this.toast.info('Please enter cancellation reason');
      return;
    }
 
    this.orders[index].status = 'Cancelled';
    this.orders[index].cancellationReason = this.cancelReason.trim();
    this.orders[index].cancelledAt = this.datePipe.transform(
      new Date(),
      'dd MMM yyyy, hh:mm a'
    );
 
    this.persistOrders();
    this.toast.success('Order cancelled successfully');
    this.closeAllActionBoxes();
  }
 
  exchangeOrder(index: number): void {
    if (!this.exchangeReason.trim()) {
      this.toast.info('Please enter exchange reason');
      return;
    }
 
    this.orders[index].status = 'Exchange Requested';
    this.orders[index].exchangeReason = this.exchangeReason.trim();
    this.orders[index].exchangedAt = this.datePipe.transform(
      new Date(),
      'dd MMM yyyy, hh:mm a'
    );
 
    this.persistOrders();
    this.toast.success('Exchange request submitted');
    this.closeAllActionBoxes();
  }
 
  returnOrder(index: number): void {
    if (!this.returnReason.trim()) {
      this.toast.info('Please enter return reason');
      return;
    }
 
    this.orders[index].status = 'Return Requested';
    this.orders[index].returnReason = this.returnReason.trim();
    this.orders[index].returnedAt = this.datePipe.transform(
      new Date(),
      'dd MMM yyyy, hh:mm a'
    );
 
    this.persistOrders();
    this.toast.success('Return request submitted');
    this.closeAllActionBoxes();
  }
}
 