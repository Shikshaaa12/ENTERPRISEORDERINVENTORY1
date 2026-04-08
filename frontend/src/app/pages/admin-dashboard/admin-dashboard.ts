import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProductItem, ProductService } from '../../services/product.service';
import { ToastService } from '../../services/toast.service';
 
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.scss'],
  providers: [DatePipe]
})
export class AdminDashboardComponent implements OnInit {
  products: ProductItem[] = [];
  orders: any[] = [];
 
  product: ProductItem = {
    id: 0,
    name: '',
    imageUrl: '',
    price: 0,
    sizes: [],
    category: ''
  };
 
  sizesInput: string = '';
  isEditMode = false;
 
  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private router: Router,
    private toast: ToastService,
    private datePipe: DatePipe
  ) {
    this.loadProducts();
  }
 
  ngOnInit(): void {
    this.loadOrders();
  }
 
  loadProducts(): void {
    this.products = this.productService.getProducts();
  }
 
  loadOrders(): void {
    this.orders = JSON.parse(localStorage.getItem('orders') || '[]');
    this.orders = [...this.orders].reverse();
  }
 
  saveOrdersToStorage(): void {
    const originalOrders = [...this.orders].reverse();
    localStorage.setItem('orders', JSON.stringify(originalOrders));
    this.syncAllOrdersToUsers();
  }
 
  syncOrderToUserStorage(order: any): void {
    if (!order.ownerOrderKey) {
      return;
    }
 
    const userOrders = JSON.parse(localStorage.getItem(order.ownerOrderKey) || '[]');
 
    const updatedUserOrders = userOrders.map((userOrder: any) =>
      userOrder.id === order.id
        ? { ...userOrder, ...order }
        : userOrder
    );
 
    localStorage.setItem(order.ownerOrderKey, JSON.stringify(updatedUserOrders));
  }
 
  syncAllOrdersToUsers(): void {
    this.orders.forEach(order => {
      this.syncOrderToUserStorage(order);
    });
  }
 
  markOrderAsShipped(index: number): void {
    this.orders[index].status = 'Shipped';
    this.saveOrdersToStorage();
    this.toast.success('Order marked as shipped');
  }
 
  markOrderAsDelivered(index: number): void {
    this.orders[index].status = 'Delivered';
    this.orders[index].deliveredDate = new Date().toISOString();
    this.saveOrdersToStorage();
    this.toast.success('Order marked as delivered');
  }
 
  approveExchange(index: number): void {
    this.orders[index].status = 'Exchange Approved';
    this.saveOrdersToStorage();
    this.toast.success('Exchange approved');
  }
 
  approveReturn(index: number): void {
    this.orders[index].status = 'Returned';
    this.saveOrdersToStorage();
    this.toast.success('Return approved');
  }
 
  getOrderStatusClass(status: string): string {
    return (status || '').toLowerCase().replace(/\s+/g, '-');
  }
 
  getOrderTotalItems(order: any): number {
    return (order.items || []).reduce((total: number, item: any) => {
      return total + (item.quantity || 1);
    }, 0);
  }
 
  saveProduct(): void {
    this.product.sizes = this.sizesInput
      .split(',')
      .map(size => size.trim())
      .filter(size => size.length > 0);
 
    if (
      !this.product.id ||
      !this.product.name ||
      !this.product.imageUrl ||
      !this.product.price ||
      !this.product.category
    ) {
      this.toast.info('Please fill all fields');
      return;
    }
 
    if (this.isEditMode) {
      this.productService.updateProduct(this.product);
      this.toast.success('Product updated successfully');
    } else {
      this.productService.addProduct({ ...this.product });
      this.toast.success('Product added successfully');
    }
 
    this.resetForm();
    this.loadProducts();
  }
 
  editProduct(product: ProductItem): void {
    this.product = { ...product };
    this.sizesInput = product.sizes?.join(', ') || '';
    this.isEditMode = true;
  }
 
  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
    this.loadProducts();
    this.toast.success('Product deleted successfully');
  }
 
  goToProfileSettings(): void {
    this.router.navigate(['/admin-profile-settings']);
  }
 
  resetForm(): void {
    this.product = {
      id: 0,
      name: '',
      imageUrl: '',
      price: 0,
      sizes: [],
      category: ''
    };
 
    this.sizesInput = '';
    this.isEditMode = false;
  }
 
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/admin-login']);
  }
}
 