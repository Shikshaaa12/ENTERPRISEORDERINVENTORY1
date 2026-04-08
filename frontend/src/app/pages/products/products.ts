import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { ToastService } from '../../services/toast.service';
import { AuthService } from '../../services/auth.service';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router'; 
import { RouterLink } from '@angular/router'; 
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent,RouterLink],
  templateUrl: './products.html',
  styleUrls: ['./products.scss']
})
export class ProductsComponent implements OnInit, OnDestroy {
  products: any[] = [];
  filteredProducts: any[] = [];
 
  selectedCategory: string = '';
  searchText: string = '';
  priceFilter: string = '';
 
  constructor(
    private productService: ProductService,
    private toast: ToastService,
    private authService: AuthService,
    private router : Router
  ) {}
 
  ngOnInit(): void {
    this.loadProducts();
    window.addEventListener('searchUpdated', this.handleSearchUpdate);
  }
 
  ngOnDestroy(): void {
    window.removeEventListener('searchUpdated', this.handleSearchUpdate);
  }
 
  handleSearchUpdate = (): void => {
    this.applySavedFilters();
  }
  openProduct(id: number): void {
  this.router.navigate(['/product', id]);
}
 
  loadProducts(): void {
    const data = this.productService.getProducts();
 
    this.products = data.map((item: any) => ({
      ...item,
      selectedSize: item.selectedSize || '',
      bargainInput: '',
      bargainMessage: '',
      bargainMessageType: '',
      bargainAppliedPrice: null,
      counterOfferPrice: null
    }));
 
    this.applySavedFilters();
  }
 
  applySavedFilters(): void {
    this.selectedCategory = localStorage.getItem('selectedCategory') || '';
    this.searchText = localStorage.getItem('searchQuery') || '';
    this.priceFilter = localStorage.getItem('priceFilter') || '';
 
    this.filterProducts();
  }
 
  onCategoryChange(): void {
    if (this.selectedCategory) {
      localStorage.setItem('selectedCategory', this.selectedCategory);
    } else {
      localStorage.removeItem('selectedCategory');
    }
 
    this.filterProducts();
  }
 
  onSearchInput(): void {
    if (this.searchText.trim()) {
      localStorage.setItem('searchQuery', this.searchText.trim());
    } else {
      localStorage.removeItem('searchQuery');
    }
 
    this.filterProducts();
  }
 
  onPriceChange(): void {
    if (this.priceFilter) {
      localStorage.setItem('priceFilter', this.priceFilter);
    } else {
      localStorage.removeItem('priceFilter');
    }
 
    this.filterProducts();
  }
 
  clearAllFilters(): void {
    this.selectedCategory = '';
    this.searchText = '';
    this.priceFilter = '';
 
    localStorage.removeItem('selectedCategory');
    localStorage.removeItem('searchQuery');
    localStorage.removeItem('priceFilter');
 
    this.filterProducts();
  }
 
  filterProducts(): void {
    const search = this.searchText.trim().toLowerCase();
    const category = this.selectedCategory.trim().toLowerCase();
 
    this.filteredProducts = this.products.filter((item: any) => {
      const itemCategory = (item.category || '').toLowerCase();
      const itemName = (item.name || '').toLowerCase();
      const itemPrice = Number(item.bargainAppliedPrice || item.price || 0);
 
      const matchesCategory = !category || itemCategory === category;
      const matchesSearch =
        !search ||
        itemName.includes(search) ||
        itemCategory.includes(search);
 
      let matchesPrice = true;
 
      if (this.priceFilter === 'below500') {
        matchesPrice = itemPrice < 500;
      } else if (this.priceFilter === '500to1000') {
        matchesPrice = itemPrice >= 500 && itemPrice <= 1000;
      } else if (this.priceFilter === '1000to2000') {
        matchesPrice = itemPrice > 1000 && itemPrice <= 2000;
      } else if (this.priceFilter === 'above2000') {
        matchesPrice = itemPrice > 2000;
      }
 
      return matchesCategory && matchesSearch && matchesPrice;
    });
  }
 
  selectSize(product: any, size: string): void {
    product.selectedSize = size;
  }
 
  getMinimumOffer(product: any): number {
    return Math.floor((product.price || 0) * 0.7);
  }
 
  getSuggestedHighOffer(product: any): number {
    return Math.floor((product.price || 0) * 0.92);
  }
 
  setQuickOffer(product: any, percentage: number): void {
    product.bargainInput = Math.floor((product.price || 0) * percentage).toString();
  }
 
  applyBargain(product: any): void {
    const offer = Number(product.bargainInput);
    const actualPrice = Number(product.price || 0);
    const minAllowed = this.getMinimumOffer(product);
    const suggestedHigh = this.getSuggestedHighOffer(product);
 
    product.bargainMessage = '';
    product.bargainMessageType = '';
    product.bargainAppliedPrice = null;
    product.counterOfferPrice = null;
 
    if (!offer || offer <= 0) {
      product.bargainMessage = 'Please enter a valid offer amount';
      product.bargainMessageType = 'error';
      return;
    }
 
    if (offer < minAllowed) {
      product.bargainMessage = `Offer too low. Try above ₹${minAllowed}`;
      product.bargainMessageType = 'error';
      return;
    }
 
    if (offer >= suggestedHigh && offer <= actualPrice) {
      product.bargainAppliedPrice = offer;
      product.bargainMessage = `Offer accepted at ₹${offer}`;
      product.bargainMessageType = 'success';
      this.filterProducts();
      return;
    }
 
    if (offer >= minAllowed && offer < suggestedHigh) {
      const counter = Math.floor((offer + actualPrice * 0.9) / 2);
      product.counterOfferPrice = counter;
      product.bargainAppliedPrice = counter;
      product.bargainMessage = `Counter offer: ₹${counter}`;
      product.bargainMessageType = 'info';
      this.filterProducts();
      return;
    }
 
    if (offer > actualPrice) {
      product.bargainMessage = `Offer cannot be more than ₹${actualPrice}`;
      product.bargainMessageType = 'error';
    }
  }
 
  resetBargain(product: any): void {
    product.bargainInput = '';
    product.bargainMessage = '';
    product.bargainMessageType = '';
    product.bargainAppliedPrice = null;
    product.counterOfferPrice = null;
    this.filterProducts();
  }
 
  addToWishlist(product: any): void {
    const wishlistKey = this.authService.getUserStorageKey('wishlistItems');
    const existingWishlist = JSON.parse(localStorage.getItem(wishlistKey) || '[]');
 
    const alreadyExists = existingWishlist.some((item: any) => item.id === product.id);
 
    if (alreadyExists) {
      this.toast.info('Item already in wishlist');
      return;
    }
 
    existingWishlist.push({
      ...product,
      finalPrice: product.bargainAppliedPrice || product.price
    });
 
    localStorage.setItem(wishlistKey, JSON.stringify(existingWishlist));
    window.dispatchEvent(new Event('wishlistUpdated'));
    this.toast.success('Added to wishlist');
  }
 
  addToBag(product: any): void {
    if (product.sizes?.length && !product.selectedSize) {
      this.toast.info('Please select a size first');
      return;
    }
 
    const bagKey = this.authService.getUserStorageKey('bagItems');
    const existingBag = JSON.parse(localStorage.getItem(bagKey) || '[]');
 
    const finalPrice = product.bargainAppliedPrice || product.price;
 
    const existingIndex = existingBag.findIndex(
      (item: any) =>
        item.id === product.id &&
        (item.selectedSize || '') === (product.selectedSize || '')
    );
 
    if (existingIndex > -1) {
      existingBag[existingIndex].quantity =
        (existingBag[existingIndex].quantity || 1) + 1;
      existingBag[existingIndex].price = finalPrice;
      existingBag[existingIndex].finalPrice = finalPrice;
    } else {
      existingBag.push({
        ...product,
        quantity: 1,
        selectedSize: product.selectedSize || '',
        price: finalPrice,
        finalPrice: finalPrice
      });
    }
 
    localStorage.setItem(bagKey, JSON.stringify(existingBag));
    window.dispatchEvent(new Event('bagUpdated'));
 
    this.toast.success(
      product.bargainAppliedPrice
        ? `Added to bag at ₹${finalPrice}`
        : 'Added to bag'
    );
  }
}
 