import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { ToastService } from '../../services/toast.service';
import { AuthService } from '../../services/auth.service';
import { AuthRequiredPopupComponent } from '../../shared/auth-required-popup/auth-required-popup';
 
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, AuthRequiredPopupComponent],
  templateUrl: './cart.html',
  styleUrls: ['./cart.scss']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  totalAmount: number = 0;
  couponCode: string = '';
  appliedCoupon: string = '';
  discountAmount: number = 0;
  finalAmount: number = 0;
  couponMessage: string = '';
  couponMessageType: 'success' | 'error' | '' = '';
 
  showAuthPopup = false;
 
  showPaymentOptions: boolean = false;
  selectedPaymentMethod: string = 'upi';
 
  isProcessingPayment: boolean = false;
  paymentButtonText: string = 'Confirm Payment';
 
  selectedUpiApp: string = '';
  upiId: string = '';
  cardNumber: string = '';
  cardHolderName: string = '';
  expiryDate: string = '';
  cvv: string = '';
 
  errors = {
    upiId: '',
    cardNumber: '',
    cardHolderName: '',
    expiryDate: '',
    cvv: ''
  };
 
  touched = {
    upiId: false,
    cardNumber: false,
    cardHolderName: false,
    expiryDate: false,
    cvv: false
  };
 
  constructor(
    private router: Router,
    private toast: ToastService,
    private authService: AuthService
  ) {}
 
  ngOnInit(): void {
    this.migrateOldOrders();
    this.loadCartItems();
  }
 
  migrateOldOrders(): void {
    const oldOrders = JSON.parse(localStorage.getItem('myOrders') || '[]');
    const newOrders = JSON.parse(localStorage.getItem('orders') || '[]');
 
    if (oldOrders.length > 0 && newOrders.length === 0) {
      localStorage.setItem('orders', JSON.stringify(oldOrders));
      localStorage.removeItem('myOrders');
    }
  }
 
  loadCartItems(): void {
    const bagKey = this.authService.getUserStorageKey('bagItems');
    const userBagData = localStorage.getItem(bagKey);
    const oldBagData = localStorage.getItem('bagItems');
 
    if (userBagData) {
      this.cartItems = JSON.parse(userBagData);
    } else if (oldBagData) {
      this.cartItems = JSON.parse(oldBagData);
      localStorage.setItem(bagKey, oldBagData);
      localStorage.removeItem('bagItems');
    } else {
      this.cartItems = [];
    }
 
    this.calculateTotal();
    window.dispatchEvent(new Event('bagUpdated'));
  }
 
  calculateTotal(): void {
    this.totalAmount = this.cartItems.reduce((total, item) => {
      return total + ((item.price || item.item_price || 0) * (item.quantity || 1));
    }, 0);
 
    this.calculateFinalAmount();
  }
 
  calculateFinalAmount(): void {
    this.finalAmount = Math.max(this.totalAmount - this.discountAmount, 0);
  }
 
  applyCoupon(): void {
    const code = this.couponCode.trim().toUpperCase();
 
    if (!code) {
      this.couponMessage = 'Please enter a coupon code';
      this.couponMessageType = 'error';
      return;
    }
 
    if (this.totalAmount <= 0) {
      this.couponMessage = 'Your bag is empty';
      this.couponMessageType = 'error';
      return;
    }
 
    let discount = 0;
 
    if (code === 'SAVE10') {
      discount = Math.floor(this.totalAmount * 0.10);
    } else if (code === 'FLAT200') {
      discount = this.totalAmount >= 1000 ? 200 : 0;
 
      if (discount === 0) {
        this.couponMessage = 'FLAT200 works only for orders above ₹1000';
        this.couponMessageType = 'error';
        return;
      }
    } else if (code === 'WELCOME15') {
      discount = Math.floor(this.totalAmount * 0.15);
      if (discount > 300) {
        discount = 300;
      }
    } else {
      this.couponMessage = 'Invalid coupon code';
      this.couponMessageType = 'error';
      return;
    }
 
    this.discountAmount = discount;
    this.appliedCoupon = code;
    this.couponMessage = `${code} applied successfully`;
    this.couponMessageType = 'success';
    this.calculateFinalAmount();
  }
 
  removeCoupon(): void {
    this.couponCode = '';
    this.appliedCoupon = '';
    this.discountAmount = 0;
    this.couponMessage = 'Coupon removed';
    this.couponMessageType = 'success';
    this.calculateFinalAmount();
  }
 
  increaseQuantity(item: any): void {
    item.quantity = (item.quantity || 1) + 1;
    this.updateCart();
  }
 
  decreaseQuantity(item: any): void {
    if ((item.quantity || 1) > 1) {
      item.quantity = (item.quantity || 1) - 1;
      this.updateCart();
    }
  }
 
  changeSize(item: any, newSize: string): void {
    item.selectedSize = newSize;
    this.updateCart();
  }
 
  removeItem(index: number): void {
    this.cartItems.splice(index, 1);
    this.updateCart();
    this.toast.success('Item removed from bag');
  }
 
  updateCart(): void {
    const bagKey = this.authService.getUserStorageKey('bagItems');
    localStorage.setItem(bagKey, JSON.stringify(this.cartItems));
    localStorage.setItem('bagItems', JSON.stringify(this.cartItems));
    this.calculateTotal();
    window.dispatchEvent(new Event('bagUpdated'));
  }
 
  placeOrder(): void {
    if (!this.authService.isUserLoggedIn()) {
      this.showAuthPopup = true;
      return;
    }
 
    if (this.cartItems.length === 0) {
      this.toast.info('Your bag is empty');
      return;
    }
 
    this.showPaymentOptions = true;
    this.resetValidationState();
  }
 
  closeAuthPopup(): void {
    this.showAuthPopup = false;
  }
 
  selectPaymentMethod(method: string): void {
    this.selectedPaymentMethod = method;
    this.selectedUpiApp = '';
    this.resetValidationState();
  }
 
  selectUpiApp(app: string): void {
    this.selectedUpiApp = app;
    this.selectedPaymentMethod = 'upi';
  }
 
  resetValidationState(): void {
    this.errors = {
      upiId: '',
      cardNumber: '',
      cardHolderName: '',
      expiryDate: '',
      cvv: ''
    };
 
    this.touched = {
      upiId: false,
      cardNumber: false,
      cardHolderName: false,
      expiryDate: false,
      cvv: false
    };
  }
 
  markTouched(field: keyof typeof this.errors): void {
    this.touched[field] = true;
    this.validateField(field);
  }
 
  validateField(field: keyof typeof this.errors): void {
    switch (field) {
      case 'upiId':
        this.errors.upiId = this.validateUpiId();
        break;
      case 'cardNumber':
        this.errors.cardNumber = this.validateCardNumber();
        break;
      case 'cardHolderName':
        this.errors.cardHolderName = this.validateCardHolderName();
        break;
      case 'expiryDate':
        this.errors.expiryDate = this.validateExpiryDate();
        break;
      case 'cvv':
        this.errors.cvv = this.validateCvv();
        break;
    }
  }
 
  validateUpiId(): string {
    const value = this.upiId.trim();
 
    if (!value) {
      return 'Please enter UPI ID';
    }
 
    const upiRegex = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/;
    if (!upiRegex.test(value)) {
      return 'Enter a valid UPI ID';
    }
 
    return '';
  }
 
  validateCardNumber(): string {
    const raw = this.cardNumber.replace(/\s+/g, '');
 
    if (!raw) {
      return 'Please enter card number';
    }
 
    if (!/^\d{16}$/.test(raw)) {
      return 'Card number must be 16 digits';
    }
 
    return '';
  }
 
  validateCardHolderName(): string {
    const value = this.cardHolderName.trim();
 
    if (!value) {
      return 'Please enter name on card';
    }
 
    if (!/^[a-zA-Z\s]{3,}$/.test(value)) {
      return 'Enter a valid card holder name';
    }
 
    return '';
  }
 
  validateExpiryDate(): string {
    const value = this.expiryDate.trim();
 
    if (!value) {
      return 'Please enter expiry date';
    }
 
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
      return 'Use MM/YY format';
    }
 
    const [mm, yy] = value.split('/');
    const month = Number(mm);
    const year = Number(`20${yy}`);
 
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
 
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      return 'Card has expired';
    }
 
    return '';
  }
 
  validateCvv(): string {
    const value = this.cvv.trim();
 
    if (!value) {
      return 'Please enter CVV';
    }
 
    if (!/^\d{3}$/.test(value)) {
      return 'CVV must be 3 digits';
    }
 
    return '';
  }
 
  isFieldInvalid(field: keyof typeof this.errors): boolean {
    return this.touched[field] && !!this.errors[field];
  }
 
  formatCardNumber(): void {
    const raw = this.cardNumber.replace(/\D/g, '').slice(0, 16);
    this.cardNumber = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
    this.validateField('cardNumber');
  }
 
  formatExpiryDate(): void {
    const raw = this.expiryDate.replace(/\D/g, '').slice(0, 4);
 
    if (raw.length >= 3) {
      this.expiryDate = `${raw.slice(0, 2)}/${raw.slice(2)}`;
    } else {
      this.expiryDate = raw;
    }
 
    this.validateField('expiryDate');
  }
 
  formatCvv(): void {
    this.cvv = this.cvv.replace(/\D/g, '').slice(0, 3);
    this.validateField('cvv');
  }
 
  getCardType(): string {
    const raw = this.cardNumber.replace(/\s+/g, '');
 
    if (/^4/.test(raw)) {
      return 'Visa';
    }
 
    if (/^(5[1-5])/.test(raw)) {
      return 'Mastercard';
    }
 
    if (/^(34|37)/.test(raw)) {
      return 'Amex';
    }
 
    if (raw) {
      return 'Card';
    }
 
    return 'Bank Card';
  }
 
validatePaymentDetails(): boolean {
    let valid = true;
 
    if (this.selectedPaymentMethod === 'upi') {
      this.touched.upiId = true;
      this.errors.upiId = this.validateUpiId();
 
      if (this.errors.upiId) {
        valid = false;
      }
    }
 
    if (
      this.selectedPaymentMethod === 'credit-card' ||
      this.selectedPaymentMethod === 'debit-card'
    ) {
      this.touched.cardNumber = true;
      this.touched.cardHolderName = true;
      this.touched.expiryDate = true;
      this.touched.cvv = true;
 
      this.errors.cardNumber = this.validateCardNumber();
      this.errors.cardHolderName = this.validateCardHolderName();
      this.errors.expiryDate = this.validateExpiryDate();
      this.errors.cvv = this.validateCvv();
 
      if (
        this.errors.cardNumber ||
        this.errors.cardHolderName ||
        this.errors.expiryDate ||
        this.errors.cvv
      ) {
        valid = false;
      }
    }
 
    return valid;
  }
confirmOrder(): void {
  if (this.isProcessingPayment) {
    return;
  }
 
  if (!this.validatePaymentDetails()) {
    this.toast.info('Please correct the highlighted payment details');
    return;
  }
 
  this.isProcessingPayment = true;
  this.paymentButtonText = 'Processing...';
 
  setTimeout(() => {
    const paymentMethod =
      this.selectedPaymentMethod === 'cod'
        ? 'Cash on Delivery'
        : this.selectedPaymentMethod === 'upi'
        ? this.selectedUpiApp
          ? `UPI (${this.selectedUpiApp})`
          : 'UPI'
        : this.selectedPaymentMethod === 'credit-card'
        ? 'Credit Card'
        : 'Debit Card';
 
    const estimatedDeliveryDate = new Date();
    estimatedDeliveryDate.setDate(estimatedDeliveryDate.getDate() + 3);
 
    const orderData = {
      id: 'ORD' + Date.now(),
      items: [...this.cartItems],
      totalAmount: this.finalAmount,
      originalAmount: this.totalAmount,
      discountAmount: this.discountAmount,
      appliedCoupon: this.appliedCoupon,
      paymentMethod: paymentMethod,
      orderDate: new Date().toLocaleString(),
      status: 'Placed',
      estimatedDelivery: estimatedDeliveryDate.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      deliveredDate: '',
      ownerOrderKey: this.authService.getUserStorageKey('orders'),
 
    };
 
    const userOrderKey = this.authService.getUserStorageKey('orders');
    const existingUserOrders = JSON.parse(localStorage.getItem(userOrderKey) || '[]');
    existingUserOrders.unshift(orderData);
    localStorage.setItem(userOrderKey, JSON.stringify(existingUserOrders));
 
    const adminOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    adminOrders.unshift(orderData);
    localStorage.setItem('orders', JSON.stringify(adminOrders));
 
    localStorage.setItem('lastOrder', JSON.stringify(orderData));
 
    const bagKey = this.authService.getUserStorageKey('bagItems');
    localStorage.removeItem(bagKey);
    localStorage.removeItem('bagItems');
 
    this.cartItems = [];
    this.totalAmount = 0;
    this.discountAmount = 0;
    this.finalAmount = 0;
    this.couponCode = '';
    this.appliedCoupon = '';
    this.couponMessage = '';
    this.couponMessageType = '';
    this.showPaymentOptions = false;
 
    this.selectedUpiApp = '';
    this.upiId = '';
    this.cardNumber = '';
    this.cardHolderName = '';
    this.expiryDate = '';
    this.cvv = '';
 
    this.resetValidationState();
 
    this.isProcessingPayment = false;
    this.paymentButtonText = 'Confirm Payment';
 
    window.dispatchEvent(new Event('bagUpdated'));
 
    this.router.navigate(['/payment-success']);
  }, 1500);
}
}