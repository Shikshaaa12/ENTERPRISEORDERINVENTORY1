import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { ToastService } from '../../services/toast.service';
import { AuthService } from '../../services/auth.service';
import { AuthRequiredPopupComponent } from '../../shared/auth-required-popup/auth-required-popup';
 
@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, NavbarComponent, AuthRequiredPopupComponent],
  templateUrl: './wishlist.html',
  styleUrls: ['./wishlist.scss']
})
export class WishlistComponent implements OnInit {
  wishlistItems: any[] = [];
  showAuthPopup = false;
 
  constructor(
    private toast: ToastService,
    private authService: AuthService
  ) {}
 
  ngOnInit(): void {
    this.loadWishlistItems();
  }
 
  loadWishlistItems(): void {
    const wishlistKey = this.authService.getUserStorageKey('wishlistItems');
    this.wishlistItems = JSON.parse(localStorage.getItem(wishlistKey) || '[]');
  }
 
  removeFromWishlist(index: number): void {
    const wishlistKey = this.authService.getUserStorageKey('wishlistItems');
 
    this.wishlistItems.splice(index, 1);
    localStorage.setItem(wishlistKey, JSON.stringify(this.wishlistItems));
    window.dispatchEvent(new Event('wishlistUpdated'));
    this.toast.success('Removed from wishlist');
  }
 
  addToBag(item: any, index: number): void {
    if (!this.authService.isUserLoggedIn()) {
      this.showAuthPopup = true;
      return;
    }
 
    const bagKey = this.authService.getUserStorageKey('bagItems');
    const wishlistKey = this.authService.getUserStorageKey('wishlistItems');
 
    let bagItems = JSON.parse(localStorage.getItem(bagKey) || '[]');
 
    const existingItem = bagItems.find((product: any) =>
      product.id === item.id &&
      (product.selectedSize || '') === (item.selectedSize || '')
    );
 
    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      bagItems.push({
        ...item,
        quantity: item.quantity || 1
      });
    }
 
    localStorage.setItem(bagKey, JSON.stringify(bagItems));
    window.dispatchEvent(new Event('bagUpdated'));
 
    this.wishlistItems.splice(index, 1);
    localStorage.setItem(wishlistKey, JSON.stringify(this.wishlistItems));
    window.dispatchEvent(new Event('wishlistUpdated'));
 
    this.toast.success(item.name + ' added to bag 🛍️');
  }
 
  closeAuthPopup(): void {
    this.showAuthPopup = false;
  }
}
